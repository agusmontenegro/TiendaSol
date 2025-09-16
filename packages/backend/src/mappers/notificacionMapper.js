import { Notificacion } from "../models/entities/notificacion/notificacion.js";
export class NotificacionMapper {
  mapToNotificacion(dataObject) {
    if (!dataObject) return null;

    const notificacionData = {
      usuarioDestino: dataObject.usuarioDestino,
      mensaje: dataObject.mensaje,
      fechaAlta: dataObject.fechaAlta,
      leida: dataObject.leida,
    };
    const notificacion = new Notificacion(notificacionData);
    notificacion.id = dataObject._id ? dataObject._id.toString() : null;
    return notificacion;
  }
  mapToNotificaciones(dataObjects) {
    if (!dataObjects || !Array.isArray(dataObjects)) return [];
    return dataObjects.map(this.mapToNotificacion.bind(this));
  }
}
