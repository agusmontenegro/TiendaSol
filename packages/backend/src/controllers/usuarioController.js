import { isValidObjectId } from "mongoose";
import { FormatoInvalido } from "../errors/formatoInvalido.js";
import { CampoRequerido } from "../errors/campoRequerido.js";
import { RecursoNoExistente } from "../errors/recursoNoExistente.js";

export class UsuarioController {
  constructor(usuarioService, notificacionService) {
    this.usuarioService = usuarioService;
    this.notificacionService = notificacionService;
  }

  async obtenerNotificaciones(req, res) {
    const { usuarioId } = req.params;
    const { page = 1, limit = 10, leidas = false } = req.query;

    if (!usuarioId) throw new CampoRequerido("usuarioId");
    if (!isValidObjectId(usuarioId)) throw new FormatoInvalido("usuarioId");

    const notificacionesPaginadas =
      await this.notificacionService.obtenerPorUsuario(
        usuarioId,
        page,
        limit,
        leidas
      );
    res.status(200).json(notificacionesPaginadas);
  }

  async buscarTodos(req, res) {
    const { page = 1, limit = 10 } = req.query;
    const filtros = req.query;

    const usuariosPaginados = await this.usuarioService.buscarTodos(
      page,
      limit,
      filtros
    );
    res.status(200).json(usuariosPaginados);
  }

  async crear(req, res) {
    const body = req.body;
    const nuevoUsuario = await this.usuarioService.crear(body);
    res.status(201).json(nuevoUsuario);
  }

  async buscarPorId(req, res) {
    const { usuarioId } = req.params;

    if (!usuarioId) throw new CampoRequerido("usuarioId");
    if (!isValidObjectId(usuarioId)) throw new FormatoInvalido("usuarioId");

    const usuario = await this.usuarioService.buscarPorId(usuarioId);

    if (!usuario) throw new RecursoNoExistente("Usuario", usuarioId);

    res.status(200).json(usuario);
  }

  async eliminar(req, res) {
    const { usuarioId } = req.params;

    if (!usuarioId) throw new CampoRequerido("usuarioId");
    if (!isValidObjectId(usuarioId)) throw new FormatoInvalido("usuarioId");

    const usuario = await this.usuarioService.buscarPorId(usuarioId);

    if (!usuario) throw new RecursoNoExistente("Usuario", usuarioId);

    const usuarioEliminado = await this.usuarioService.eliminar(usuarioId);
    res.status(200).json(usuarioEliminado);
  }

  async actualizar(req, res) {
    const { usuarioId } = req.params;
    const body = req.body;

    if (!usuarioId) throw new CampoRequerido("usuarioId");

    if (!isValidObjectId(usuarioId)) throw new FormatoInvalido("usuarioId");

    const usuario = await this.usuarioService.buscarPorId(usuarioId);

    if (!usuario) throw new RecursoNoExistente("Usuario", usuarioId);

    const usuarioActualizado = await this.usuarioService.actualizar(
      usuarioId,
      body
    );

    if (!usuarioActualizado) throw new RecursoNoExistente("Usuario", usuarioId);

    res.json(usuarioActualizado);
  }

  async obtenerHistorialDePedidos(req, res) {
    const usuario = req.usuario;
    console.log(usuario)
    const historialPedidos =
      await this.usuarioService.obtenerHistorialPedidos(usuario.id);
    res.status(200).json(historialPedidos);
  }

    async obtenerHistorialDePedidosVendedor(req, res) {
    const usuario = req.usuario;
    console.log(usuario)
    const historialPedidos =
      await this.usuarioService.obtenerHistorialPedidosVendedor(usuario.id);
    res.status(200).json(historialPedidos);
  }
}

