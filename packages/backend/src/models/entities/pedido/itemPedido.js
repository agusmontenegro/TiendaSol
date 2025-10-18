import { CampoRequerido } from "../../../errors/campoRequerido.js"

export class ItemPedido {
    constructor(itemData) {
        if (!itemData.producto) {
            throw new CampoRequerido("Producto")
        }

        if (!itemData.cantidad) {
            throw new CampoRequerido("Cantidad")
        }

        if (!itemData.precioUnitario) {
            throw new CampoRequerido("Precio")
        }

        this.producto = itemData.producto
        this.cantidad = itemData.cantidad
        this.precioUnitario = itemData.precioUnitario
    }

    subTotal() {
        return this.cantidad * this.precioUnitario
    }

    getDetalle() {
        return `- ${this.getProducto().getTitulo()} x${this.cantidad}`;
    }

    getCantidad() {
        return this.cantidad
    }

    getProducto() {
        return this.producto
    }

    getPrecioUnitario() {
        return this.precioUnitario
    }

    setProducto(valor) {
        if (!valor)
            throw new CampoRequerido("Producto");
        this.producto = valor;
    }

    setCantidad(valor) {
        if (!valor)
            throw new CampoRequerido("Cantidad");
        this.cantidad = valor;
    }

    setPrecioUnitario(valor) {
        if (!valor)
            throw new CampoRequerido("Precio");
        this.precioUnitario = valor;
    }
}