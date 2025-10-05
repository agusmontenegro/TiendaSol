import { NotificacionController } from "../controllers/notificacionController.js";
import { notificacionErrorHandler } from "../middlewares/notificacionMiddleware.js";
import express from "express";

const pathNotificacion = "/notificaciones";

export default function notificacionRoutes(getController) {
    const router = express.Router();

    //defino como verbo patch ya que al marcar como leida una notificacion
    //simplemente es la actualizacion PARCIAL de un recurso
    router.patch(pathNotificacion + "/:notificacionId", async (req, res, next) => {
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