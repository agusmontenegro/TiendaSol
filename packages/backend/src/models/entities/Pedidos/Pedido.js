import { CambioEstadoPedido } from "./CambioEstadoPedido.js"

export class Pedido {
    // uso un objeto pedidoData para evitar el code smell de parametros largos
    constructor(pedidoData) {
        this.id
        this.comprador = pedidoData.comprador
        this.items = []
        this.moneda = pedidoData.moneda
        this.total = 0
        this.direccionEntrega = pedidoData.direccionEntrega
        this.estado = EstadoPedido.PENDIENTE
        this.fechaDeCreacion = pedidoData.fecha || new Date()
        this.historialEstado = []
    }

    calcularTotal() {
        this.total = this.items.reduce((total, item) => total += item.subTotal(), 0)
    }

    actualizarEstado(nuevoEstado, quien, motivo) {
        if (!EstadoPedido.hasOwnProperty(nuevoEstado))
            throw new Error(`Error al actualizarEstado. Estado no reconocido: ${nuevoEstado}`);

        const cambioEstado = new CambioEstadoPedido({ estado: nuevoEstado, pedido: this, usuario: quien, motivo: motivo })
        this.estado = nuevoEstado;
        this.historialEstado.push(cambioEstado)
    }

    // uso los metodos get porque por mas que sean publicos los atributos
    // trato de mantener las reglas del OOP
    validarStock() {
        return this.items.every(item => item.getProducto().estaDisponible(item.getCantidad()))
    }
}      
