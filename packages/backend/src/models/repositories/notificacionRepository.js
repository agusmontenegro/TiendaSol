import { NotificacionModel } from "../schemas/notificacionSchema.js";

export class NotificacionRepository {
  async buscarPorId(id) {
    const notificacion = await NotificacionModel.findById(id);
    return notificacion;
  }

  async crear(notificacionData) {
    const notificacion = await NotificacionModel.create(notificacionData);
    return notificacion;
  }

  async actualizar(notificacion) {
    return await NotificacionModel.findOneAndUpdate(
      { _id: notificacion.id },
      notificacion,
      {
        new: true,
        runValidators: true,
        upsert: false
      });
  }

  async eliminar(id) {
    const notificacionEliminada = await NotificacionModel.findByIdAndDelete(id);
    return notificacionEliminada;
  }

  async buscarTodos(filtros) {
    const { leidas } = filtros;
    let query = {};

    if (leidas)
      query.leida = leidas;

    const notificaciones = await NotificacionModel.find(query);
    return notificaciones;
  }

  async buscarPorPagina(page, limit, filtros) {
    const { usuarioId, leidas } = filtros;
    let query = {};

    if (leidas)
      query.leida = leidas;

    if (usuarioId)
      query['usuarioDestino._id'] = usuarioId;

    const skip = (page - 1) * limit;
    const notificaciones = await NotificacionModel.find(query)
      .limit(limit)
      .skip(skip);
    return notificaciones;
  }

  async contarTodos() {
    const cantidadNotificaciones = await NotificacionModel.estimatedDocumentCount()
    return cantidadNotificaciones;
  }
}
