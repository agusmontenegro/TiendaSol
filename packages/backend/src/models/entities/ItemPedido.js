export class itemPedido{
    constructor(itemData){
        this.producto = itemData.producto
        this.cantidad = itemData.cantidad
        this.precioUnitario = itemData.precioUnitario
    }

    subTotal(){
        return this.cantidad * this.precioUnitario
    }

    getCantidad(){
        return this.cantidad
    }

    getProducto(){
        return this.producto
    }
}