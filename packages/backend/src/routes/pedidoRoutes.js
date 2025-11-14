import { PedidoController } from "../controllers/pedidoController.js";
import { restringirA, verificarToken } from "../middlewares/authMiddleware.js";
import express from "express";
import { TipoUsuario } from "../models/entities/usuario/tipoUsuario.js";

const pathPedido = "/pedidos";

export default function pedidoRoutes(getController) {
  const router = express.Router();

  router.post(
    pathPedido,
    verificarToken,
    restringirA(TipoUsuario.COMPRADOR),
    async (req, res, next) => {
      try {
        console.log("entro a crear")
        await getController(PedidoController).crear(req, res);
      } catch (err) {
        next(err);
      }
    }
  );

  router.get(
    pathPedido + "/:pedidoId",
    verificarToken,
    async (req, res, next) => {
      try {
        await getController(PedidoController).buscarPorId(req, res);
      } catch (err) {
        next(err);
      }
    }
  );

  router.get(pathPedido, verificarToken, async (req, res, next) => {
    try {
      await getController(PedidoController).buscarTodos(req, res);
    } catch (err) {
      next(err);
    }
  });
  router.patch(
    pathPedido + "/:pedidoId",
    verificarToken,
    async (req, res, next) => {
      try {
        await getController(PedidoController).actualizarEstado(req, res);
      } catch (err) {
        next(err);
      }
    }
  );

  router.delete(
    pathPedido + "/:pedidoId",
    verificarToken,
    restringirA(TipoUsuario.ADMIN),
    async (req, res, next) => {
      try {
        await getController(PedidoController).eliminar(req, res);
      } catch (err) {
        next(err);
      }
    }
  );

  return router;
}
