import { ProductoController } from "../controllers/productoController.js";
import { restringirA, verificarToken } from "../middlewares/authMiddleware.js";
import express from "express";
import { TipoUsuario } from "../models/entities/usuario/tipoUsuario.js";

const pathProducto = "/productos";

export default function productoRoutes(getController) {
  const router = express.Router();

  router.post(
    pathProducto,
    verificarToken,
    restringirA(TipoUsuario.ADMIN),
    async (req, res, next) => {
      try {
        await getController(ProductoController).crear(req, res);
      } catch (err) {
        next(err);
      }
    }
  );

  router.get(pathProducto + "/:productoId", async (req, res, next) => {
    try {
      await getController(ProductoController).buscarPorId(req, res);
    } catch (err) {
      next(err);
    }
  });

  router.get(pathProducto, async (req, res, next) => {
    try {
      await getController(ProductoController).buscarTodos(req, res);
    } catch (err) {
      next(err);
    }
  });

  return router;
}
