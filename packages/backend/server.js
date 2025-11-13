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

    // --- Middlewares base ---
    this.#app.use(express.json());

    // --- CORS CONFIG ---
    try {
      const FRONTEND_URL = process.env.FRONTEND_URL; // opcional: setear en Render
      const allowed = [
        FRONTEND_URL, // si existe variable de entorno
        "https://stellular-bavarois-fae3ea.netlify.app", // dominio producción
        "http://localhost:3000" // entorno local
      ].filter(Boolean);

      const corsOptions = {
        origin: function (origin, callback) {
          // Permitir requests sin origen (por ejemplo curl, Postman)
          if (!origin) return callback(null, true);

          // Aceptar si coincide con lista o si es deploy preview de Netlify
          if (allowed.includes(origin) || /\.netlify\.app$/.test(origin)) {
            return callback(null, true);
          }

          // Rechazar cualquier otro
          console.warn("[CORS] Rechazado:", origin);
          return callback(new Error("Not allowed by CORS: " + origin));
        },
        methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
        credentials: false
      };

      this.#app.use(cors(corsOptions));
      this.#app.options("*", cors(corsOptions));

      console.log(
        "[Server] CORS configurado. Allowed:",
        allowed.length ? allowed : "solo *.netlify.app"
      );
    } catch (e) {
      console.error("[Server] Error al configurar CORS:", e);
    }

    // --- Manejo de errores global ---
    this.#app.use(errorHandler);
  }

  setRoutes(routes) {
    this.#routes = routes;
  }

  addController(path, controller) {
    this.#controllers[path] = controller;
    this.#app.use(path, controller.router);
  }

  listen() {
    this.#app.listen(this.port, () => {
      console.log(`Server running on port ${this.port}`);
    });
  }
}
