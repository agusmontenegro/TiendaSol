import { ProductoController } from "../controllers/productoController.js";
import { restringirA, verificarToken } from "../middlewares/authMiddleware.js";
import express from "express";
import { TipoUsuario } from "../models/entities/usuario/tipoUsuario.js";
import { upload } from "../middlewares/multerConfig.js";
const pathProducto = "/productos";

export default function productoRoutes(getController) {
  const router = express.Router();

  router.post(
    pathProducto,
    verificarToken,
    upload.array('fotos', 5),
    restringirA(TipoUsuario.VENDEDOR),
    async (req, res, next) => {
      try {
        await getController(ProductoController).crear(req, res);
      } catch (err) {
        next(err);
      }
    }
  );

  router.put(
    pathProducto + "/:productoId", 
    verificarToken,
    upload.array('fotos', 5),
    restringirA(TipoUsuario.VENDEDOR),
    async (req, res, next) => {
      try {
        await getController(ProductoController).actualizar(req, res);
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