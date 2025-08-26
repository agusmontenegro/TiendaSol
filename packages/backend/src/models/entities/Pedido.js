import { CambioEstadoPedido } from "./CambioEstadoPedido"

export class Pedido{
    // uso un objeto pedidoData para evitar el code smell de parametros largos
    constructor(pedidoData){
        this.id = pedidoData.id
        this.comprador = pedidoData.comprador
        this.items = pedidoData.items
        this.moneda = pedidoData.moneda
        this.direccionEntrega = pedidoData.direccionEntrega
        this.estado = pedidoData.estadoPedido
        this.fechaDeCreacion = pedidoData.fecha || new Date()
        this.historialEstado = pedidoData.historial 
    }

    // consideracion: podriamos tomar como que siempre que se crea un pedido arranca
    // en pendiente

    calcularTotal(){
        return this.items.reduce((total, item) => total += item.subTotal(),0)
    }

    actualizarEstado(nuevoEstado, quien, motivo){
        const cambioEstado = new CambioEstadoPedido({estado: nuevoEstado, pedido: this, usuario: quien, motivo: motivo})
        this.historialEstado.push(cambioEstado)
    }

    // uso los metodos get porque por mas que sean publicos los atributos
    // trato de mantener las reglas del OOP
    validarStock(){ 
        return this.items.every(item => item.getProducto().estaDisponible(item.getCantidad()))
    }
}      
