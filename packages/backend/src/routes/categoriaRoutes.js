import { CategoriaController } from "../controllers/categoriaController.js";
import { restringirA, verificarToken } from "../middlewares/authMiddleware.js";
import express from "express";
import { TipoUsuario } from "../models/entities/usuario/tipoUsuario.js";

const pathCategoria = "/categorias";

export default function categoriaRoutes(getController) {
  const router = express.Router();

  router.get(pathCategoria + "/", async (req, res, next) => {
    try {
      await getController(CategoriaController).buscarTodos(req, res);
    } catch (err) {
      next(err);
    }
  });

  router.get(pathCategoria + "/:categoriaId", async (req, res, next) => {
    try {
      await getController(CategoriaController).buscarPorId(req, res);
    } catch (err) {
      next(err);
    }
  });

  router.post(
    pathCategoria,
    verificarToken,
    restringirA(TipoUsuario.ADMIN),
    async (req, res, next) => {
      try {
        await getController(CategoriaController).crear(req, res);
      } catch (err) {
        next(err);
      }
    }
  );

  return router;
}
