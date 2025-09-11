export class Notificacion {

    constructor(notificacionData) {
        if (!notificacionData.usuarioDestino) {
            throw new Error("El campo Usuario destino es obligatorio")
        }

        if (!notificacionData.mensaje) {
            throw new Error("El campo Mensaje es obligatorio")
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