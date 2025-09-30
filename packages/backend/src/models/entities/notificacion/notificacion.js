import { CampoRequerido } from "../../../errors/campoRequerido.js"

export class Notificacion {

    constructor(notificacionData) {
        if (!notificacionData.usuarioDestino) {
            throw new CampoRequerido(notificacionData.usuarioDestino)
        }

        if (!notificacionData.mensaje) {
            throw new CampoRequerido(notificacionData.mensaje)
        }

        this.usuarioDestino = notificacionData.usuarioDestino
        this.mensaje = notificacionData.mensaje
        this.fechaAlta = notificacionData.fechaAlta || new Date()
        this.leida = false
    }

    marcarComoLeida() {
        this.leida = true;
        this.fechaLeida = new Date()
    }
}