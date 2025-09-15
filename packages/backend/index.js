import dotenv from "dotenv"
dotenv.config();
import express from "express"
import { Server } from "./server.js"

import routes from "./src/routes/routes.js"

import { HealthController } from "./src/controllers/healthController.js"

import { NotificacionController } from "./src/controllers/notificacionController.js"
import { NotificacionService } from "./src/services/notificacionService.js"
import { NotificacionRepository } from "./src/models/repositories/notificacionRepository.js"
import { NotificacionMapper } from "./src/mappers/notificacionMapper.js"

import { UsuarioController } from "./src/controllers/usuarioController.js"
import { UsuarioService } from "./src/services/usuarioService.js"
import { UsuarioRepository } from "./src/models/repositories/usuarioRepository.js"
import { UsuarioMapper } from "./src/mappers/usuarioMapper.js"
import { connectDB } from "./src/utils/db/conn.js";

const app = express()
app.use(express.json())

await connectDB()

const port = process.env.SERVER_PORT || 3000

const server = new Server(app, port)

//Health
const healthController = new HealthController()
server.setController(HealthController, healthController)

//Notificacion
const notificacionMapper = new NotificacionMapper()
const notificacionRepository = new NotificacionRepository(notificacionMapper)
const notificacionService = new NotificacionService(notificacionRepository)
const notificacionController = new NotificacionController(notificacionService)
server.setController(NotificacionController, notificacionController)

//Usuario
const usuarioMapper = new UsuarioMapper();
const usuarioRepository = new UsuarioRepository(usuarioMapper)
const usuarioService = new UsuarioService(usuarioRepository)
const usuarioController = new UsuarioController(usuarioService)
server.setController(UsuarioController, usuarioController)


routes.forEach(route => server.addRoute(route))
server.configureRoutes();
server.launch();