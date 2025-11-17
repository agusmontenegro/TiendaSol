import { isValidObjectId } from "mongoose";
import { FormatoInvalido } from "../errors/formatoInvalido.js";
import { RecursoNoExistente } from "../errors/recursoNoExistente.js";
import { CampoRequerido } from "../errors/campoRequerido.js";
import { Notificacion } from "../models/entities/notificacion/notificacion.js";
import { EstadoPedido } from "../models/entities/pedido/estadoPedido.js";
import { CampoInconsistente } from "../errors/campoInconsistente.js";

export class NotificacionService {
  constructor(factoryNotificacion, notificacionRepository) {
    this.factoryNotificacion = factoryNotificacion;
    this.notificacionRepository = notificacionRepository;
  }

  async obtenerPorUsuario(usuarioId, page, limit, leidas) {
    if (!usuarioId) {
      throw new CampoRequerido("usuarioId");
    }
    if (!isValidObjectId(usuarioId))
      throw new CampoInconsistente(
        "El ID del usuario debe ser un ObjectID valido"
      );

    const filtros = {};

    if (typeof leidas !== "undefined") {
      if (leidas === "true" || leidas === true) {
        filtros.leida = true;
      } else if (leidas === "false" || leidas === false) {
        filtros.leida = false;
      }
    }

    filtros.usuarioId = usuarioId;

    const numeroPagina = Math.max(Number(page), 1);
    const elementosXPagina = Math.min(Math.max(Number(limit), 1), 100);

    const notificaciones = await this.notificacionRepository.buscarPorPagina(
      numeroPagina,
      limit,
      filtros
    );

    const totalNoLeidas = await this.notificacionRepository.contarTodos({
      usuarioId,
      leida: false,
    });

    const total = await this.notificacionRepository.contarTodos(filtros);
    const totalPaginas = Math.ceil(total / elementosXPagina);

    return {
      pagina: numeroPagina,
      perPage: elementosXPagina,
      total: total,
      totalPaginas: totalPaginas,
      totalNoLeidas: totalNoLeidas,
      data: notificaciones,
    };
  }

  async marcarComoLeida(notificacionId) {
    if (!isValidObjectId(notificacionId))
      throw new FormatoInvalido(notificacionId);

    const notificacion =
      await this.notificacionRepository.buscarPorId(notificacionId);

    if (!notificacion) {
      throw new RecursoNoExistente("Notificación", notificacionId);
    }

    notificacion.marcarComoLeida();
    const notificacionLeida =
      await this.notificacionRepository.actualizar(notificacion);

    return notificacionLeida;
  }

  async notificarSegunEstado(pedido, estado) {
    const acciones = {
      [EstadoPedido.PENDIENTE]: () =>
        this.notificarPedidoCreadoAlVendedor(pedido),
      [EstadoPedido.CONFIRMADO]: () =>
        this.notificarPedidoConfirmadoAlComprador(pedido),
      [EstadoPedido.ENVIADO]: () =>
        this.notificarPedidoEnviadoAlComprador(pedido),
      [EstadoPedido.CANCELADO]: () =>
        this.notificarPedidoCanceladoAlVendedor(pedido),
    };

    if (acciones[estado]) {
      await acciones[estado]();
    }
  }

  async notificarPedidoCreadoAlVendedor(pedido) {
    const notificacion =
      this.factoryNotificacion.crearPedidoCreadoParaVendedor(pedido);
    await this.guardarNotificacion(notificacion);
  }

  async notificarPedidoConfirmadoAlComprador(pedido) {
    const notificacion =
      this.factoryNotificacion.crearPedidoConfirmadoParaComprador(pedido);
    await this.guardarNotificacion(notificacion);
  }

  async notificarPedidoEnviadoAlComprador(pedido) {
    const notificacion =
      this.factoryNotificacion.crearPedidoEnviadoParaComprador(pedido);
    await this.guardarNotificacion(notificacion);
  }

  async notificarPedidoCanceladoAlVendedor(pedido) {
    const notificacion =
      this.factoryNotificacion.crearPedidoCanceladoParaVendedor(pedido);
    await this.guardarNotificacion(notificacion);
  }

  async guardarNotificacion(nuevaNotificacionJSON) {
    const nuevaNotificacion = new Notificacion({
      usuarioDestino: nuevaNotificacionJSON.usuarioDestino,
      mensaje: nuevaNotificacionJSON.mensaje,
    });

    const notificacionGuardada =
      await this.notificacionRepository.crear(nuevaNotificacion);
    return notificacionGuardada;
  }

  async buscarPorId(id) {
    const notificacion = await this.notificacionRepository.buscarPorId(id);

    if (!notificacion) throw new RecursoNoExistente("Notificacion", id);

    return notificacion;
  }

  async eliminar(id) {
    const notificacionEliminada =
      await this.notificacionRepository.eliminar(id);

    if (!notificacionEliminada) {
      throw new RecursoNoExistente("Notificacion", id);
    }

    return notificacionEliminada;
  }
}