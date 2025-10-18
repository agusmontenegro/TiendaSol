import { UsuarioController } from "../controllers/usuarioController.js";
import { usuarioErrorHandler } from "../middlewares/usuarioMiddleware.js";
import express from "express";

const pathUsuario = "/usuarios";

export default function usuarioRoutes(getController) {
    const router = express.Router();

    router.get(pathUsuario + "/:usuarioId", async (req, res, next) => {
        try {
            await getController(UsuarioController).buscarPorId(req, res);
        } catch (err) {
            next(err)
        }
    });

    router.get(pathUsuario, async (req, res, next) => {
        try {
            await getController(UsuarioController).buscarTodos(req, res);
        } catch (err) {
            next(err)
        }
    });

    router.post(pathUsuario, async (req, res, next) => {
        try {
            await getController(UsuarioController).crear(req, res);
        } catch (err) {
            next(err)
        }
    });

    router.patch(pathUsuario + "/:usuarioId", async (req, res, next) => {
        try {
            await getController(UsuarioController).actualizar(req, res);
        } catch (err) {
            next(err)
        }
    });

    router.delete(pathUsuario + "/:usuarioId", async (req, res, next) => {
        try {
            await getController(UsuarioController).eliminar(req, res);
        } catch (err) {
            next(err)
        }
    });

    router.get(pathUsuario + "/:usuarioId/notificaciones", async (req, res, next) => {
        try {
            await getController(UsuarioController).obtenerNotificaciones(req, res);
        } catch (err) {
            next(err)
        }
    });

    router.get(pathUsuario + "/:usuarioId/historialPedidos", async(req, res, next)=>{
        try {
            await getController(UsuarioController).obtenerHistorialDePedidos(req, res);
        } catch (err) {
            next(err)
        }
    })

    router.use(usuarioErrorHandler);

    return router;
}