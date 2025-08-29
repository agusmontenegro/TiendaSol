export class Notificacion {
    constructor(datos) {
        this.id = datos.id
        this.usuarioDestino = datos.usuarioDestino
        this.mensaje = datos.mensaje
        this.fechaAlta = datos.fechaAlta
        this.leida = false
        this.fechaLeida = undefined
    }

    marcarComoLeida() {
        this.leida = true;
        this.fechaLeida = new Date()
    }
}