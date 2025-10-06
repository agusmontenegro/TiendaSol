import { CategoriaController } from "../controllers/categoriaController.js";
import { categoriaErrorHandler } from "../middlewares/categoriaMiddleware.js";
import express from "express";

const pathCategoria = "/categorias";

export default function categoriaRoutes(getController) {
    const router = express.Router();

    router.get(pathCategoria + "/", async (req, res, next) => {
        try {
            await getController(CategoriaController).buscarTodos(req, res);
        } catch (err) {
            next(err)
        }
    });

    router.get(pathCategoria + "/:categoriaId", async (req, res, next) => {
        try {
            await getController(CategoriaController).buscarPorId(req, res);
        } catch (err) {
            next(err)
        }
    });

    router.post(pathCategoria, async (req, res, next) => {
        try {
            await getController(CategoriaController).crear(req, res);
        } catch (err) {
            next(err)
        }
    });

    router.use(categoriaErrorHandler);

    return router;
}