import { isValidObjectId } from "mongoose";
import { FormatoInvalido } from "../errors/formatoInvalido.js";
import { RecursoNoExistente } from "../errors/recursoNoExistente.js";

export class UsuarioController {

  constructor(usuarioService) {
    this.usuarioService = usuarioService
  }

  // async obtenerNotificaciones(req, res) {
  //   const { usuarioId } = req.params;
  //   const { page = 1, limit = 10, leidas = false } = req.query;

  //   if (isNaN(Number(usuarioId))) {
  //     res.status(400).json({ error: "El ID del usuario debe ser un numérico" });
  //   }

  //   const notificacionesPaginadas = await this.notificacionService.obtenerPorUsuario(usuarioId, page, limit, leidas);

  //   if (notificacionesPaginadas === null) {
  //     return res.status(204).send()
  //   }

  //   res.status(200).json(result);
  // }

  async buscarTodos(req, res) {
    const { page = 1, limit = 10 } = req.query;
    const filtros = req.query;

    const usuariosPaginados = await this.usuarioService.buscarTodos(page, limit, filtros);

    if (usuariosPaginados === null) {
      return res.status(204).send();
    }

    res.status(200).json(usuariosPaginados);
  }

  async crear(req, res) {
    const body = req.body;
    const nuevoUsuario = await this.usuarioService.crear(body);
    res.status(201).json(nuevoUsuario);
  }

  async buscarPorId(req, res) {
    const { usuarioId } = req.params;

    if (!isValidObjectId(usuarioId))
      throw new FormatoInvalido(usuarioId)


    const usuario = await this.usuarioService.buscarPorId(usuarioId);
    res.status(200).json(usuario);
  }

  async eliminar(req, res) {
    const { usuarioId } = req.params;

    if (!isValidObjectId(usuarioId))
      throw new FormatoInvalido(usuarioId)


    const usuarioEliminado = await this.usuarioService.eliminar(usuarioId);
    res.status(200).json(usuarioEliminado);
  }

  // async actualizar(req, res) {
  //   const resultId = idTransform.safeParse(req.params.id);

  //   if (resultId.error) {
  //     res.status(400).json(resultId.error.issues);
  //     return;
  //   }

  //   const id = resultId.data;

  //   const body = req.body;
  //   const resultBody = alojamientoSchema.safeParse(body);

  //   const alojamientoActualizado = await this.alojamientoService.actualizar(
  //     id,
  //     resultBody.data
  //   );

  //   if (!alojamientoActualizado) {
  //     res.status(404).json({
  //       error: "No existe el alojamiento que se intenta eliminar con ese ID.",
  //     });
  //     return;
  //   }

  //   res.json(alojamientoActualizado);
  // }
}