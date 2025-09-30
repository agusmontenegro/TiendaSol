import { EstadoPedido } from "./estadoPedido.js"
import { CambioEstadoPedido } from "./cambioEstadoPedido.js"
import { TransicionesDeEstado } from "./estadoPedido.js";
import { esEstadoValido } from "../../../utils/helpers.js";

export class Pedido {
    constructor(pedidoData) {
        //Se analizará si es necesario validar que inicialmente sea obligatorio el comprador
        if (!pedidoData.comprador) {
            throw new Error("El campo Comprador es obligatorio")
        }

        if (!pedidoData.direccionEntrega) {
            throw new Error("El campo Dirección de entrega es obligatorio")
        }

        this.comprador = pedidoData.comprador
        this.items = []
        this.total = 0
        this.moneda = pedidoData.moneda
        this.direccionEntrega = pedidoData.direccionEntrega
        this.estado = EstadoPedido.PENDIENTE
        this.fechaDeCreacion = pedidoData.fecha || new Date()
        this.historialEstados = []
    }

    calcularTotal() {
        this.total = this.items.reduce((total, item) => total += item.subTotal(), 0)
    }

    actualizarEstado(nuevoEstado, quien, motivo) {
        if (!nuevoEstado) {
            throw new Error("Para realizar cambios de estado el nuevo estado no debe ser nulo")
        }

        if (!esEstadoValido(nuevoEstado)) {
            throw new Error(`El nuevo estado es inválido: ${nuevoEstado}`);
        }

        if (!TransicionesDeEstado.puedeTransicionar(this.estado, nuevoEstado)) {
            throw new Error(`Transición inválida: no se puede pasar de ${this.estado} a ${nuevoEstado}`);
        }

        const cambioEstado = new CambioEstadoPedido({ estado: nuevoEstado, pedido: this, usuario: quien, motivo: motivo })
        this.estado = nuevoEstado;
        this.agregarAlHistorialDeEstados(cambioEstado);
    }

    // uso los metodos get porque por mas que sean publicos los atributos
    // trato de mantener las reglas del OOP
    validarStock() {
        return this.items.every(item => item.getProducto().estaDisponible(item.getCantidad()))
    }

    agregarItem(item) {
        this.items.push(item)
    }

    quitarItem(item) {
        this.items = this.items.filter(i => i !== item);
    }

    agregarAlHistorialDeEstados(estado) {
        this.historialEstados.push(estado)
    }

    quitarDelHistorialDeEstados(estado) {
        this.historialEstados = this.historialEstados.filter(e => e !== estado);
    }
}      
