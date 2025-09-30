import { esMonedaValida } from "../../../utils/helpers.js";

export class Producto {
    constructor(productoData) {
        if (!productoData.titulo) {
            throw new Error("El campo Título es obligatorio")
        }

        //Suponemos que el precio y la moneda para un producto deben ser obligatorios desde el inicio. 
        //Aunque se puede quitar tranquilamente y setear luego en otra instancia
        if (!productoData.precio) {
            throw new Error("El campo Precio es obligatorio")
        }

        if (!productoData.moneda) {
            throw new Error("El campo Moneda es obligatorio")
        }

        if (!esMonedaValida(productoData.moneda.toLowerCase())) {
            throw new Error(`Tipo de moneda es inválido: ${productoData.moneda}`);
        }

        if (!productoData.vendedor) {
            throw new Error("El campo Vendedor es obligatorio")
        }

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

    agregarCategoria(categoria) {
        this.categorias.push(categoria)
    }

    quitarCategoria(categoria) {
        this.categorias = this.categorias.filter(cat => cat !== categoria);
    }

    agregarFoto(foto) {
        this.fotos.push(foto)
    }

    quitarFoto(foto) {
        this.fotos = this.fotos.filter(f => f !== foto);
    }
}