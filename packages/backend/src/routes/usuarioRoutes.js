import { UsuarioController } from "../controllers/usuarioController.js";
import { restringirA, verificarToken } from "../middlewares/authMiddleware.js";
import express from "express";
import { TipoUsuario } from "../models/entities/usuario/tipoUsuario.js";

const pathUsuario = "/usuarios";

export default function usuarioRoutes(getController) {
  const router = express.Router();

    router.get(
    pathUsuario + "/historialPedidos",
    verificarToken,
    async (req, res, next) => {
      try {
        await getController(UsuarioController).obtenerHistorialDePedidos(
          req,
          res
        );
      } catch (err) {
        next(err);
      }
    }
  );

  router.get(
    pathUsuario + "/historialPedidosVendedor",
    verificarToken,
    async (req, res, next) => {
      try {
        await getController(UsuarioController).obtenerHistorialDePedidosVendedor(
          req,
          res
        );
      } catch (err) {
        next(err);
      }
    }
  );


  router.get(
    pathUsuario + "/:usuarioId",
    verificarToken,
    async (req, res, next) => {
      try {
        if (req.usuario.id.toString() !== req.params.usuarioId)
          return res.status(403);
        await getController(UsuarioController).buscarPorId(req, res);
      } catch (err) {
        next(err);
      }
    }
  );

  router.get(
    pathUsuario,
    verificarToken,
    restringirA(TipoUsuario.ADMIN),
    async (req, res, next) => {
      try {
        await getController(UsuarioController).buscarTodos(req, res);
      } catch (err) {
        next(err);
      }
    }
  );

  router.post(pathUsuario, async (req, res, next) => {
    try {
      await getController(UsuarioController).crear(req, res);
    } catch (err) {
      next(err);
    }
  });

  router.patch(
    pathUsuario + "/:usuarioId",
    verificarToken,
    async (req, res, next) => {
      try {
        if (req.usuario.id.toString() !== req.params.usuarioId)
          return res.status(403);
        await getController(UsuarioController).actualizar(req, res);
      } catch (err) {
        next(err);
      }
    }
  );

  router.delete(
    pathUsuario + "/:usuarioId",
    verificarToken,
    async (req, res, next) => {
      try {
        await getController(UsuarioController).eliminar(req, res);
      } catch (err) {
        next(err);
      }
    }
  );

  router.get(
    pathUsuario + "/:usuarioId/notificaciones",
    verificarToken,
    async (req, res, next) => {
      try {
        await getController(UsuarioController).obtenerNotificaciones(req, res);
      } catch (err) {
        next(err);
      }
    }
  );


  return router;
}
