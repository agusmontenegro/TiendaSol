import { PedidoController } from "../controllers/pedidoController.js";
import { pedidoErrorHandler } from "../middlewares/pedidoMiddleware.js";
import express from "express";

const pathPedido = "/pedidos";

export default function pedidoRoutes(getController) {
    const router = express.Router();

    router.post(pathPedido, async (req, res, next) => {
        try {
            await getController(PedidoController).crear(req, res);
        } catch (err) {
            next(err)
        }
    });

    router.get(pathPedido + "/:pedidoId", async (req, res, next) => {
        try {
            await getController(PedidoController).buscarPorId(req, res);
        } catch (err) {
            next(err)
        }
    });

    router.get(pathPedido, async (req, res, next) => {
        try {
            await getController(PedidoController).buscarTodos(req, res);
        } catch (err) {
            next(err)
        }
    });

    router.patch(pathPedido + "/:pedidoId", async (req, res, next) => {
        try {
            await getController(PedidoController).actualizarEstado(req, res)
        } catch (err) {
            next(err)
        }
    });

    router.delete(pathPedido + "/:pedidoId", async (req, res, next) => {
        try {
            await getController(PedidoController).eliminar(req, res);
        } catch (err) {
            next(err)
        }
    });

    router.use(pedidoErrorHandler);

    return router;
}