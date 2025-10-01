import { CampoRequerido } from "../../../errors/campoRequerido.js"

export class Notificacion {

    constructor(notificacionData) {
        if (!notificacionData.usuarioDestino) {
            throw new CampoRequerido("Usuario destino")
        }

        if (!notificacionData.mensaje) {
            throw new CampoRequerido("mensaje")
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

    getUsuarioDestino() {
        return this.usuarioDestino
    }

    getMensaje() {
        return this.mensaje
    }

    getFechaAlta() {
        return this.fechaAlta
    }

    getLeida() {
        return this.leida
    }

    setUsuarioDestino(valor) {
        if (!valor)
            throw new CampoRequerido("usuarioDestino");
        this.usuarioDestino = valor;
    }

    setMensaje(valor) {
        if (!valor)
            throw new CampoRequerido("mensaje");
        this.mensaje = valor;
    }

    setFechaAlta(valor) {
        this.fechaAlta = valor || new Date();
    }

    setLeida(valor) {
        this.leida = Boolean(valor);
    }

    setFechaLeida(valor) {
        this.fechaLeida = valor;
    }
}