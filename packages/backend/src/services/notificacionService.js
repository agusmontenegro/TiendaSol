import { isValidObjectId } from "mongoose";
import { FormatoInvalido } from "../errors/formatoInvalido.js";
import { RecursoNoExistente } from "../errors/recursoNoExistente.js";
import { CampoRequerido } from "../errors/campoRequerido.js";
import { Notificacion } from "../models/entities/notificacion/notificacion.js";

export class NotificacionService {

  constructor(factoryNotificacion, notificacionRepository) {
    this.factoryNotificacion = factoryNotificacion;
    this.notificacionRepository = notificacionRepository;
  }

  async obtenerPorUsuario(usuarioId, page, limit, leidas) {
    if (!usuarioId) {
      throw new CampoRequerido("usuarioId")
    }
    if (!isValidObjectId(usuarioId)) {
      throw new FormatoInvalido("El ID del usuario debe ser un numérico")
    }

    const filtros = {};

    if (typeof leidas !== "undefined") {
      filtros.leidas = leidas === "true";
      filtros.usuarioId = usuarioId;
    }

    const numeroPagina = Math.max(Number(page), 1)
    const elementosXPagina = Math.min(Math.max(Number(limit), 1), 100)

    const notificaciones = await this.notificacionRepository.buscarPorPagina(page, limit, filtros);

    const total = await this.notificacionRepository.contarTodos();
    const totalPaginas = Math.ceil(total / elementosXPagina)

    return {
      pagina: numeroPagina,
      perPage: elementosXPagina,
      total: total,
      totalPaginas: totalPaginas,
      data: notificaciones
    }
  }

  async marcarComoLeida(notificacionId) {

    if (!isValidObjectId(notificacionId))
      throw new FormatoInvalido(notificacionId)

    const notificacion = await this.notificacionRepository.buscarPorId(notificacionId);

    if (!notificacion) {
      throw new RecursoNoExistente("Notificación", notificacionId);
    }

    notificacion.marcarComoLeida();
    const notificacionLeida = await this.notificacionRepository.actualizar(notificacion);

    return notificacionLeida;
  }

  async notificarVendedorPedidoCreado(pedido) {
    const notificacion = this.factoryNotificacion.crearPedidoCreadoParaVendedor(pedido);
    await this.crear(notificacion)
  }

  async notificarPedidoConfirmado(pedido) {
    const notificacion = this.factoryNotificacion.crearSegunPedido(pedido);
    await this.crear(notificacion)
  }

  async notificarPedidoPreparado(pedido) {
    const notificacion = this.factoryNotificacion.crearSegunPedido(pedido);
    await this.crear(notificacion)
  }

  async notificarPedidoEnviado(pedido) {
    const notificacion = this.factoryNotificacion.crearSegunPedido(pedido);
    await this.crear(notificacion)
  }

  async notificarPedidoEntregado(pedido) {
    const notificacion = this.factoryNotificacion.crearSegunPedido(pedido);
    await this.crear(notificacion)
  }

  async notificarPedidoCancelado(pedido) {
    const notificacion = this.factoryNotificacion.crearSegunPedido(pedido);
    await this.crear(notificacion)
  }

  async crear(nuevaNotificacionJSON) {
    const nuevaNotificacion = new Notificacion({
      usuarioDestino: nuevaNotificacionJSON.usuarioDestino,
      mensaje: nuevaNotificacionJSON.mensaje
    });

    const notificacionGuardada = await this.notificacionRepository.crear(nuevaNotificacion);
    return notificacionGuardada;
  }

  async buscarPorId(id) {
    const notificacion = await this.notificacionRepository.buscarPorId(id);

    if (!notificacion)
      throw new RecursoNoExistente("Notificacion", id);

    return notificacion;
  }

  async eliminar(id) {
    const notificacionEliminada = await this.notificacionRepository.eliminar(id);

    if (!notificacionEliminada) {
      throw new RecursoNoExistente("Notificacion", id);
    }

    return notificacionEliminada;
  }
}