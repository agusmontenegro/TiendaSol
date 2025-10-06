import { esEstadoValido } from "../../../utils/helpers.js";
import { CampoRequerido } from "../../../errors/campoRequerido.js"

export class CambioEstadoPedido {
    constructor(cambioEstadoData) {
        if (!cambioEstadoData.estadoPedido) {
            throw new CampoRequerido("EstadoPedido")
        }

        if (!esEstadoValido(cambioEstadoData.estadoPedido.toLowerCase())) {
            throw new Error(`Tipo de estado es inválido: ${cambioEstadoData.estadoPedido}`);
        }

        if (!cambioEstadoData.usuario) {
            throw new CampoRequerido("Usuario")
        }

        if (!cambioEstadoData.motivo) {
            throw new CampoRequerido("Motivo")
        }

        this.fecha = cambioEstadoData.fecha || new Date()
        this.estadoPedido = cambioEstadoData.estado
        this.usuario = cambioEstadoData.usuario
        this.motivo = cambioEstadoData.motivo
    }

    getFecha() {
        return this.fecha
    }

    getEstado() {
        return this.estado
    }

    getUsuario() {
        return this.usuario
    }

    getMotivo() {
        return this.motivo
    }

    setFecha(fecha) {
        this.fecha = fecha || new Date();
    }

    setEstadoPedido(estado) {
        if (!estado) {
            throw new CampoRequerido("Estado");
        }
        if (!esEstadoValido(estado.toLowerCase())) {
            throw new Error(`Tipo de estado es inválido: ${estado}`);
        }
        this.estadoPedido = estado;
    }

    setUsuario(usuario) {
        if (!usuario) {
            throw new CampoRequerido("Usuario");
        }
        this.usuario = usuario;
    }

    setMotivo(motivo) {
        if (!motivo) {
            throw new CampoRequerido("Motivo");
        }
        this.motivo = motivo;
    }
}

