import { EstadoPedido } from "./estadoPedido.js"
import { CambioEstadoPedido } from "./cambioEstadoPedido.js"
import { TransicionesDeEstado } from "./estadoPedido.js";
import { esEstadoValido } from "../../../utils/helpers.js";
import { CampoRequerido } from "../../../errors/campoRequerido.js"
import { FormatoInvalido } from "../../../errors/formatoInvalido.js";
import { TransicionInvalida } from "../../../errors/transicionInvalida.js";

export class Pedido {
    constructor(pedidoData) {
        //Se analizará si es necesario validar que inicialmente sea obligatorio el comprador
        if (!pedidoData.comprador) {
            throw new CampoRequerido("Comprador")
        }

        if (!pedidoData.direccionEntrega) {
            throw new CampoRequerido("Dirección de entrega")
        }

        this.comprador = pedidoData.comprador
        this.items = []
        this.total = 0
        this.moneda = pedidoData.moneda
        this.direccionEntrega = pedidoData.direccionEntrega
        this.estado = EstadoPedido.PENDIENTE
        this.fechaDeCreacion = new Date()
        this.historialEstados = []
    }

    calcularTotal() {
        this.total = this.items.reduce((total, item) => total += item.subTotal(), 0)
    }

    actualizarEstado(nuevoEstado, quien, motivo) {
        if (!esEstadoValido(nuevoEstado) || !nuevoEstado) {
            throw new FormatoInvalido("estado");
        }

        if (!TransicionesDeEstado.puedeTransicionar(this.estado, nuevoEstado)) {
            throw new TransicionInvalida(this.estado, nuevoEstado);
        }

        const cambioEstado = new CambioEstadoPedido({ estadoPedido: nuevoEstado, pedido: this, usuario: quien, motivo: motivo })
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

    tieneVendedorUnico() {
        if (this.items.length === 0)
            return true;

        const vendedorUnico = this.items[0].getProducto().getVendedor();
        return this.items.every(item => item.getProducto().getVendedor() === vendedorUnico);
    }

    tieneMismaMoneda() {
        if (this.items.length === 0)
            return true;

        const moneda = this.items[0].getProducto().getMoneda();
        return this.items.every(item => item.getProducto().getMoneda() === moneda);
    }

    getDetalleProductos() {
        return this.items.map(item => item.getDetalle()).join("\n");
    }

    getDireccion() {
        const dir = this.direccionEntrega;
        return `${dir.getCalle()} ${dir.getAltura()}, ${dir.getCiudad()}, ${dir.getProvincia()}, ${dir.getPais()}`;
    }

    getComprador() {
        return this.comprador;
    }

    getItems() {
        return this.items;
    }

    getTotal() {
        return this.total;
    }

    getMoneda() {
        return this.moneda;
    }

    getDireccionEntrega() {
        return this.direccionEntrega;
    }

    getEstado() {
        return this.estado;
    }

    getFechaDeCreacion() {
        return this.fechaDeCreacion;
    }

    getHistorialEstados() {
        return this.historialEstados;
    }

    setComprador(valor) {
        if (!valor)
            throw new CampoRequerido("Comprador");
        this.comprador = valor;
    }

    setMoneda(valor) {
        this.moneda = valor;
    }

    setDireccionEntrega(valor) {
        if (!valor)
            throw new CampoRequerido("Dirección de entrega");
        this.direccionEntrega = valor;
    }

    setEstado(valor) {
        if (!esEstadoValido(valor))
            throw new Error(`Estado inválido: ${valor}`);
        this.estado = valor;
    }

    setFechaDeCreacion(valor) {
        this.fechaDeCreacion = valor || new Date();
    }
}      
