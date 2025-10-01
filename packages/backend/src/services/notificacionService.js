import { isValidObjectId } from "mongoose";
import { FormatoInvalido } from "../errors/formatoInvalido.js";
import { RecursoNoExistente } from "../errors/recursoNoExistente.js";
import { CampoRequerido } from "../errors/campoRequerido.js";
import { Notificacion } from "../models/entities/notificacion/notificacion.js";

export class NotificacionService {

  constructor(notificacionRepository) {
    this.notificacionRepository = notificacionRepository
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

    if (!isValidObjectId(usuarioId))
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

    const vendedor = pedido.items[0].getProducto().getVendedor();

    const nuevaNotificacion = {
      usuarioDestino: vendedor,
      mensaje: "Se ha creado un nuevo pedido"
    };

    this.crear(nuevaNotificacion);
  }

  async crear(nuevaNotificacionJSON) {
    const nuevaNotificacion = new Notificacion({
      usuarioDestino: nuevaNotificacionJSON.usuarioDestino,
      mensaje: nuevaNotificacionJSON.mensaje
    });

    const notificacionGuardada = await this.notificacionRepository.crear(nuevaNotificacion);
    return notificacionGuardada;
  }
}