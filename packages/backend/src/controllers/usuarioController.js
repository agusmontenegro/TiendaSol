import { isValidObjectId } from "mongoose";
import { FormatoInvalido } from "../errors/formatoInvalido.js";
import { RecursoNoExistente } from "../errors/recursoNoExistente.js";
import { CampoRequerido } from "../errors/campoRequerido.js";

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
    res.status(200).json(usuariosPaginados);
  }

  async crear(req, res) {
    const body = req.body;
    const nuevoUsuario = await this.usuarioService.crear(body);
    res.status(201).json(nuevoUsuario);
  }

  async buscarPorId(req, res) {
    const { usuarioId } = req.params;

    if (!usuarioId)
      throw new CampoRequerido("usuarioId")
    if (!isValidObjectId(usuarioId))
      throw new FormatoInvalido("usuarioId")

    const usuario = await this.usuarioService.buscarPorId(usuarioId);

    if (!usuario)
      throw new RecursoNoExistente("Usuario", usuarioId);

    res.status(200).json(usuario);
  }

  async eliminar(req, res) {
    const { usuarioId } = req.params;

    if (!usuarioId)
      throw new CampoRequerido("usuarioId")
    if (!isValidObjectId(usuarioId))
      throw new FormatoInvalido("usuarioId")

    const usuario = await this.usuarioService.buscarPorId(usuarioId);

    if (!usuario)
      throw new RecursoNoExistente("Usuario", usuarioId);

    const usuarioEliminado = await this.usuarioService.eliminar(usuarioId);
    res.status(200).json(usuarioEliminado);
  }

  async actualizar(req, res) {
    const { usuarioId } = req.params;
    const body = req.body;

    if (!usuarioId)
      throw new CampoRequerido("usuarioId")

    if (!isValidObjectId(usuarioId))
      throw new FormatoInvalido("usuarioId")

    const usuario = await this.usuarioService.buscarPorId(usuarioId);

    if (!usuario)
      throw new RecursoNoExistente("Usuario", usuarioId);

    const usuarioActualizado = await this.usuarioService.actualizar(usuarioId, body);

    if (!usuarioActualizado)
      throw new RecursoNoExistente("Usuario", usuarioId);

    res.json(usuarioActualizado);
  }
}