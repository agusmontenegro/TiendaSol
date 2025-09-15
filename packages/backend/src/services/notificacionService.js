import { CampoRequerido } from "../errors/campoRequerido.js";
import { FormatoInvalido } from "../errors/formatoInvalido.js";
import { RecursoNoExistente } from "../errors/recursoNoExistente.js";

export class NotificacionService {

  constructor(notificacionRepository) {
    this.notificacionRepository = notificacionRepository
  }

  async obtenerPorUsuario(usuarioId, page, limit, leidas) {
    if (!usuarioId) {
      throw new Error("Debe ingresar el ID de usuario")
    }

    if (isNaN(Number(usuarioId))) {
      throw new Error("El ID del usuario debe ser un numérico")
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
    if (!notificacionId) {
      throw new CampoRequerido(notificacionId)
    }

    if (isNaN(Number(notificacionId))) {
      throw new FormatoInvalido(notificacionId)
    }

    const notificacion = await this.notificacionRepository.buscarPorId(notificacionId);

    if (!notificacion) {
      throw new RecursoNoExistente("Notificación", notificacionId);
    }

    notificacion.marcarComoLeida();
    const notificacionLeida = await this.notificacionRepository.modificar(notificacion);

    return notificacionLeida;
  }

}