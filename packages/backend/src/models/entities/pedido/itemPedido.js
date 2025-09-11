export class ItemPedido {
    constructor(itemData) {
        if (!itemData.producto) {
            throw new Error("El campo Producto es obligatorio")
        }

        if (!itemData.cantidad) {
            throw new Error("El campo Cantidad es obligatorio")
        }

        if (!itemData.precioUnitario) {
            throw new Error("El campo Precio unitario es obligatorio")
        }

        this.producto = itemData.producto
        this.cantidad = itemData.cantidad
        this.precioUnitario = itemData.precioUnitario
    }

    subTotal() {
        return this.cantidad * this.precioUnitario
    }

    getCantidad() {
        return this.cantidad
    }

    getProducto() {
        return this.producto
    }
}