import { NotificacionController } from "../controllers/notificacionController.js";
import { notificacionErrorHandler } from "../middlewares/notificacionMiddleware.js";
import express from "express";

const pathNotificacion = "/notificaciones";

export default function notificacionRoutes(getController) {
    const router = express.Router();

    router.post(pathNotificacion + "/:notificacionId", async (req, res, next) => {
        try {
            await getController(NotificacionController).marcarComoLeida(req, res);
        } catch (err) {
            next(err)
        }
    });

    router.delete(pathNotificacion + "/:notificacionId", async (req, res, next) => {
        try {
            await getController(NotificacionController).eliminar(req, res);
        } catch (err) {
            next(err)
        }
    });

    router.use(notificacionErrorHandler);

    return router;
}