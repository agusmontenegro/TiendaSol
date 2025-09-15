import { Notificacion } from "../models/entities/notificacion/notificacion.js";

export class NotificacionMapper {

    mapToNotificacion(dataObject) {
        const notificacionData = {
            usuarioDestino: dataObject.usuarioDestino,
            mensaje: dataObject.mensaje,
            fechaAlta: dataObject.fechaAlta,
            leida: dataObject.leida,
        };

        const notificacion = new Notificacion(notificacionData);
        notificacion.id = dataObject.id;
        return notificacion;
    }

    mapToNotificaciones(dataObjects) {
        return dataObjects.map(this.mapToNotificacion);
    }
}