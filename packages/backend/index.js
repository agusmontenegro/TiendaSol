import dotenv from "dotenv";
dotenv.config();

console.log('DEBUG: MONGODB_URI set?', Boolean(process.env.MONGO_ATLAS_URI));
console.log('DEBUG: JWT_SECRET set?', Boolean(process.env.JWT_SECRET));
// lo voy a poner aca para que rompa si no esta seteado
if (!process.env.JWT_SECRET)
  throw new Error("Falta configurar el JWT_SECRET en el .env");

import cors from "cors";
import express from "express";
import { Server } from "./server.js";

import routes from "./src/routes/routes.js";

import { HealthController } from "./src/controllers/healthController.js";

import { cargarLocales } from "./src/locales/index.js";
import { NotificacionController } from "./src/controllers/notificacionController.js";
import { NotificacionService } from "./src/services/notificacionService.js";
import { NotificacionRepository } from "./src/models/repositories/notificacionRepository.js";
import { FactoryNotificacion } from "./src/models/entities/notificacion/factoryNotificacion.js";

import { UsuarioController } from "./src/controllers/usuarioController.js";
import { UsuarioService } from "./src/services/usuarioService.js";
import { UsuarioRepository } from "./src/models/repositories/usuarioRepository.js";

import { PedidoController } from "./src/controllers/pedidoController.js";
import { PedidoService } from "./src/services/pedidoService.js";
import { PedidoRepository } from "./src/models/repositories/pedidoRepository.js";

import { ProductoController } from "./src/controllers/productoController.js";
import { ProductoService } from "./src/services/productoService.js";
import { ProductoRepository } from "./src/models/repositories/productoRepository.js";

import { CategoriaController } from "./src/controllers/categoriaController.js";
import { CategoriaService } from "./src/services/categoriaService.js";
import { CategoriaRepository } from "./src/models/repositories/categoriaRepository.js";

import { connectDB } from "./src/utils/db/conn.js";
import { AuthService } from "./src/services/authService.js";
import { AuthController } from "./src/controllers/authController.js";

import path from 'path';

const app = express();
app.use(express.json());
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(",").map(o => o.trim())
  : [];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true, // opcional: si usás cookies o headers de auth
  })
);await connectDB();

const port = process.env.SERVER_PORT || 3000;

const server = new Server(app, port);

// para las fotos, se me hacia poco tener un archivo entero solo para esta linea:
app.use('/public', express.static(path.join(process.cwd(), 'public')));


//Health
const healthController = new HealthController();
server.setController(HealthController, healthController);

//Notificacion
const locales = await cargarLocales();
const notificacionRepository = new NotificacionRepository();
const notificacionFactory = new FactoryNotificacion("es", locales);
const notificacionService = new NotificacionService(
  notificacionFactory,
  notificacionRepository
);
const notificacionController = new NotificacionController(notificacionService);
server.setController(NotificacionController, notificacionController);

//Usuario
const usuarioRepository = new UsuarioRepository();
const usuarioService = new UsuarioService(usuarioRepository);
const usuarioController = new UsuarioController(
  usuarioService,
  notificacionService
);
server.setController(UsuarioController, usuarioController);

// Auth
const authService = new AuthService(usuarioRepository);
const authController = new AuthController(authService);
server.setController(AuthController, authController);

//Categoria
const categoriaRepository = new CategoriaRepository();
const categoriaService = new CategoriaService(categoriaRepository);
const categoriaController = new CategoriaController(categoriaService);
server.setController(CategoriaController, categoriaController);

//Producto
const productoRepository = new ProductoRepository();
const productoService = new ProductoService(productoRepository, usuarioService, categoriaService);
const productoController = new ProductoController(productoService);
server.setController(ProductoController, productoController);

//Pedido
const pedidoRepository = new PedidoRepository();
const pedidoService = new PedidoService(
  pedidoRepository,
  usuarioService,
  notificacionService,
  productoService
);
usuarioService.pedidoService= pedidoService
const pedidoController = new PedidoController(pedidoService);
server.setController(PedidoController, pedidoController);



routes.forEach((route) => server.addRoute(route));
server.configureRoutes();

app.use((req, res, next) => {
  // ⚠️ Esto debería ejecutarse último y sobrescribir todo
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; img-src 'self' data:;"
  );
  next();
});

server.launch();
