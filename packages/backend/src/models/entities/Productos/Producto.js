export class Producto {
    constructor(productoData) {
        this.id
        this.vendedor = productoData.vendedor
        this.titulo = productoData.titulo
        this.descripcion = productoData.descripcion
        this.categorias = []
        this.precio = productoData.precio
        this.moneda = productoData.moneda
        this.stock = productoData.stock
        this.fotos = []
        this.activo = productoData.activo
    }

    estaDisponible(cantidad) {
        return cantidad <= this.stock
    }

    reducirStock(cantidad) {
        if (cantidad > this.stock)
            throw new Error("Stock insuficiente para la cantidad requerida")

        this.stock -= cantidad
    }

    aumentarStock(cantidad) {
        this.stock += cantidad
    }
}