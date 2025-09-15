import { NotificacionController } from "../controllers/notificacionController.js";
import { notificacionErrorHandler } from "../middlewares/notificacionMiddleware.js";
import express from "express";

const pathNotificacion = "/notificaciones";

export default function notificacionRoutes(getController) {
    const router = express.Router();

    router.patch(pathNotificacion + "/:notificacionId", async (req, res, next) => {
        try {
            await getController(NotificacionController).marcarComoLeida(req, res);
        } catch (err) {
            next(err)
        }
    });

    router.use(notificacionErrorHandler);

    return router;
}