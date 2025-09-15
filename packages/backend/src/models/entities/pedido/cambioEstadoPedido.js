import { EstadoPedido } from "./estadoPedido.js"

export class CambioEstadoPedido {
    constructor(cambioEstadoData) {
        if (!cambioEstadoData.estadoPedido) {
            throw new Error("El campo estado es obligatorio")
        }

        if (!Object.values(EstadoPedido).includes(cambioEstadoData.estadoPedido.toLowerCase())) {
            throw new Error(`Tipo de estado es inválido: ${cambioEstadoData.estadoPedido}`);
        }

        if (!cambioEstadoData.pedido) {
            throw new Error("El campo pedido es obligatorio")
        }

        if (!cambioEstadoData.usuario) {
            throw new Error("El campo usuario es obligatorio")
        }

        if (!cambioEstadoData.motivo) {
            throw new Error("El campo motivo es obligatorio")
        }

        this.fecha = cambioEstadoData.fecha || new Date()
        this.estadoPedido = cambioEstadoData.estado
        this.pedido = cambioEstadoData.pedido
        this.usuario = cambioEstadoData.usuario
        this.motivo = cambioEstadoData.motivo
    }
}

