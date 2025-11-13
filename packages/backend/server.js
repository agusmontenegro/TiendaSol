import express from "express";
import pkgCors from "cors";
const cors = pkgCors?.default ?? pkgCors;

import { errorHandler } from "./src/middlewares/errorMiddleware.js";

export class Server {
  #controllers = {};
  #app;
  #routes;

  constructor(app, port) {
    this.#app = app;
    this.port = port;
    this.#routes = [];

    // Middlewares base
    this.#app.use(express.json());

    // CORS (configurable, seguro para deploy-previews de Netlify y localhost)
    try {
      const FRONTEND_URL = process.env.FRONTEND_URL; // opcional en Render
      const allowed = [
        FRONTEND_URL,
        "https://stellular-bavarois-fae3ea.netlify.app",
        "http://localhost:3000"
      ].filter(Boolean);

      const corsOptions = {
        origin: function (origin, callback) {
          // Allow requests with no origin (curl, Postman)
          if (!origin) return callback(null, true);

          // Allow if in explicit list or if it's a Netlify deploy preview (*.netlify.app)
          if (allowed.includes(origin) || /\.netlify\.app$/.test(origin)) {
            return callback(null, true);
          }

          console.warn("[CORS] Rejected origin:", origin);
          return callback(new Error("Not allowed by CORS: " + origin));
        },
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
        credentials: false
      };

      this.#app.use(cors(corsOptions));
      this.#app.options("*", cors(corsOptions));
      console.log("[Server] CORS configurado. Allowed:", allowed.length ? allowed : "solo *.netlify.app");
    } catch (e) {
      // Si algo falla aquí, caemos a un fallback permisivo y lo loggeamos
      console.error("[Server] Error al configurar CORS:", e && e.stack ? e.stack : e);
      try {
        this.#app.use(cors()); // fallback permisivo
        this.#app.options("*", cors());
        console.log("[Server] CORS fallback permisivo habilitado.");
      } catch (e2) {
        console.error("[Server] Error al habilitar CORS fallback:", e2 && e2.stack ? e2.stack : e2);
      }
    }

    // Error handler mount (lo dejamos aquí, el resto de rutas se montan con setRoutes/setController)
    this.#app.use(errorHandler);
  }

  // Permite recibir un array de "route factories" (funciones que retornan routers)
  setRoutes(routes) {
    if (!Array.isArray(routes)) {
      console.warn("[Server] setRoutes recibió un valor no array — ignorado.");
      return;
    }

    this.#routes = routes;
    routes.forEach((routeFactory, idx) => {
      let mounted;
      try {
        // Algunas implementaciones usan routeFactory(this.getController.bind(this))
        mounted = typeof routeFactory === "function" ? routeFactory(this.getController?.bind(this)) : routeFactory;
      } catch (err) {
        console.error(`[Server] Error invocando routeFactory en índice ${idx}:`, err && err.stack ? err.stack : err);
        return;
      }

      // Verificar que mounted sea un router válido o una función middleware
      const looksLikeRouter =
        mounted &&
        (typeof mounted === "function" || (mounted && Array.isArray(mounted.stack)));

      if (looksLikeRouter) {
        try {
          this.#app.use(mounted);
          console.log(`[Server] Montada ruta (idx ${idx}) correctamente.`);
        } catch (err) {
          console.error(`[Server] Error montando la ruta (idx ${idx}):`, err && err.stack ? err.stack : err);
        }
      } else {
        // Información para debugging: tipo resumido
        let repr;
        try {
          if (typeof mounted === "string") repr = `string(${mounted.length}): "${mounted.slice(0,140)}${mounted.length>140?'...':''}"`;
          else if (mounted === undefined) repr = "undefined";
          else if (mounted === null) repr = "null";
          else repr = `${typeof mounted} ${JSON.stringify(mounted).slice(0,200)}${JSON.stringify(mounted).length>200?'...':''}`;
        } catch (e) {
          repr = `<<no se pudo serializar: ${e.message}>>`;
        }
        console.warn(`[Server] Se intentó montar un elemento inválido en routes[${idx}]: ${repr}. Se omite.`);
      }
    });
  }

  // Añade un controlador por path y lo monta si tiene 'router'
  addController(path, controller) {
    if (!path || !controller) {
      console.warn("[Server] addController recibió path o controller inválido — ignorado.");
      return;
    }

    this.#controllers[path] = controller;
    try {
      if (controller && controller.router && typeof controller.router === "function") {
        this.#app.use(path, controller.router);
        console.log(`[Server] Controller montado en path '${path}'`);
      } else {
        console.warn(`[Server] Controller para path '${path}' no tiene router válido — sólo registrado.`);
      }
    } catch (e) {
      console.error(`[Server] Error montando controller en '${path}':`, e && e.stack ? e.stack : e);
    }
  }

  // Compatibilidad con index.js que llama setController(ControllerClass, instance)
  // Intenta inferir path desde la instancia (instance.path o instance.basePath) o usa nombre del ControllerClass
  setController(ControllerClassOrPath, controllerInstance) {
    // Si el primer argumento es una string, lo tratamos como path
    if (typeof ControllerClassOrPath === "string") {
      return this.addController(ControllerClassOrPath, controllerInstance);
    }

    // Si el primer arg es una clase/función, intentamos inferir path
    const ControllerClass = ControllerClassOrPath;
    const inferredName = ControllerClass && ControllerClass.name ? ControllerClass.name.toLowerCase() : null;

    // Algunos controllers pueden exponer 'path' o 'basePath' en la instancia
    const pathCandidate =
      (controllerInstance && (controllerInstance.path || controllerInstance.basePath)) ||
      (inferredName ? `/${inferredName}` : null);

    if (pathCandidate && controllerInstance) {
      this.#controllers[pathCandidate] = controllerInstance;
      try {
        if (controllerInstance.router && typeof controllerInstance.router === "function") {
          this.#app.use(pathCandidate, controllerInstance.router);
          console.log(`[Server] setController: montado controller en '${pathCandidate}'`);
        } else {
          console.warn(`[Server] setController: controller para '${pathCandidate}' no expone router válido — sólo registrado.`);
        }
      } catch (e) {
        console.error(`[Server] setController: error montando controller en '${pathCandidate}':`, e && e.stack ? e.stack : e);
      }
    } else if (controllerInstance) {
      // fallback: registrar bajo el nombre de la clase
      const key = inferredName || "_unknown";
      this.#controllers[key] = controllerInstance;
      console.warn(`[Server] setController: controller registrado bajo clave '${key}' sin montarlo en express (no se encontró path/router).`);
    } else {
      console.warn("[Server] setController recibió argumentos inválidos — nada hecho.");
    }
  }

  // Recuperar controllers si hace falta
  getController(name) {
    return this.#controllers[name];
  }

  // Escuchamos en el puerto
  listen() {
    const p = this.port || process.env.PORT || 3000;
    this.#app.listen(p, () => {
      console.log(`Server running on port ${p}`);
    });
  }
}
