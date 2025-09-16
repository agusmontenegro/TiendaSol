import { NotificacionModel } from "../schemas/NotificacionSchema.js";

export class NotificacionRepository {
  constructor(notificacionMapper) {
    this.notificacionMapper = notificacionMapper;
  }

  async buscarPorId(id) {
    const notificacion = await NotificacionModel.findById(id);
    return this.notificacionMapper.mapToNotificacion(notificacion);
  }

  async crear(notificacionData) {
    const notificacion = await NotificacionModel.create(notificacionData);
    return this.notificacionMapper.mapToNotificacion(notificacion);
  }

  async modificar(id, notificacionModificada) {
    const notificacionActualizada = await NotificacionModel.findByIdAndUpdate(
      id,
      notificacionModificada,
    );
    return this.notificacionMapper.mapToNotificacion(notificacionActualizada);
  }

  async eliminar(id) {
    const notificacionEliminada = await NotificacionModel.findByIdAndDelete(id);
    return this.notificacionMapper.mapToNotificacion(notificacionEliminada);
  }

  async buscarTodos(filtros) {
    const { leidas } = filtros;

    let query = {};
    if (leidas) query.leida = leidas;

    const notificaciones = await NotificacionModel.find(query);
    return this.notificacionMapper.mapToNotificaciones(notificaciones);
  }

  async buscarPorPagina(page, limit, filtros) {
    const { leidas } = filtros;
    let query = {};
    if (leidas) query.leida = leidas;

    const skip = (page - 1) * limit;
    const notificaciones = await NotificacionModel.find(query)
      .limit(limit)
      .skip(skip);
    return this.notificacionMapper.mapToNotificaciones(notificaciones);
  }
}
