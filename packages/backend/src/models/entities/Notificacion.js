import crypto from "crypto";

export class Notificacion {

    constructor(notificacion) {
        this.id = notificacion.id || crypto.randomUUID();
        this.usuarioDestino = notificacion.usuarioDestino
        this.mensaje = notificacion.mensaje
        this.fechaAlta = notificacion.fechaAlta
        this.leida = false
        this.fechaLeida = undefined
    }

    marcarComoLeida() {
        this.leida = true;
        this.fechaLeida = new Date()
    }
}