import { NotificacionModel } from "../schemas/NotificacionSchema.js";

export class NotificacionRepository {
  async buscarPorId(id) {
    const notificacion = await NotificacionModel.findById(id);
    return notificacion;
  }

  async crear(notificacionData) {
    const notificacion = await NotificacionModel.create(notificacionData);
    return notificacion;
  }

  async modificar(id, notificacionModificada) {
    const notificacionActualizada = await NotificacionModel.findByIdAndUpdate(
      id,
      notificacionModificada,
    );
    return notificacionActualizada;
  }

  async eliminar(id) {
    const notificacionEliminada = await NotificacionModel.findByIdAndDelete(id);
    return notificacionEliminada;
  }

  async buscarTodos(filtros) {
    const { leidas } = filtros;

    let query = {};
    if (leidas) query.leida = leidas;

    const notificaciones = await NotificacionModel.find(query);
    return notificaciones;
  }

  async buscarPorPagina(page, limit, filtros) {
    const { leidas } = filtros;
    let query = {};
    if (leidas) query.leida = leidas;

    const skip = (page - 1) * limit;
    const notificaciones = await NotificacionModel.find(query)
      .limit(limit)
      .skip(skip);
    return notificaciones;
  }
}
