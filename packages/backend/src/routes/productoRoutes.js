import { ProductoController } from "../controllers/productoController.js";
import { productoErrorHandler } from "../middlewares/productoMiddleware.js";
import express from "express";

const pathProducto = "/productos";

export default function productoRoutes(getController) {
    const router = express.Router();

    router.post(pathProducto, async (req, res, next) => {
        try {
            await getController(ProductoController).crear(req, res);
        } catch (err) {
            next(err)
        }
    });

    router.get(pathProducto + "/:productoId", async (req, res, next) => {
        try {
            await getController(ProductoController).buscarPorId(req, res);
        } catch (err) {
            next(err)
        }
    });
    
    router.get(pathProducto + "/:vendedorId", async (req, res, next) => {
        try {
            await getController(ProductoController).listarPorVendedor(req, res);
        } catch (err) {
         next(err);
        }
    });

    router.get(pathProducto, async (req, res, next) => {
        try {
            await getController(ProductoController).buscarTodos(req, res);
        } catch (err) {
            next(err)
        }
    });

    router.use(productoErrorHandler);

    return router;
}