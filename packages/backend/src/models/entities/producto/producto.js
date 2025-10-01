import { esMonedaValida } from "../../../utils/helpers.js";
import { CampoRequerido } from "../../../errors/campoRequerido.js";

export class Producto {
    constructor(productoData) {
        if (!productoData.titulo) {
            throw new CampoRequerido("Título")
        }

        //Suponemos que el precio y la moneda para un producto deben ser obligatorios desde el inicio. 
        //Aunque se puede quitar tranquilamente y setear luego en otra instancia
        if (!productoData.precio) {
            throw new CampoRequerido("Precio")
        }

        if (!productoData.moneda) {
            throw new CampoRequerido("Moneda")
        }

        if (!esMonedaValida(productoData.moneda.toLowerCase())) {
            throw new Error(`Tipo de moneda es inválido: ${productoData.moneda}`);
        }

        if (!productoData.vendedor) {
            throw new CampoRequerido("Vendedor")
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
        if (!this.estaDisponible(cantidad))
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

    getVendedor() {
        return this.vendedor;
    }

    getTitulo() {
        return this.titulo;
    }

    getDescripcion() {
        return this.descripcion;
    }

    getCategorias() {
        return this.categorias;
    }

    getPrecio() {
        return this.precio;
    }

    getMoneda() {
        return this.moneda;
    }

    getStock() {
        return this.stock;
    }

    getFotos() {
        return this.fotos;
    }

    getActivo() {
        return this.activo;
    }

    setVendedor(valor) {
        if (!valor)
            throw new CampoRequerido("Vendedor");
        this.vendedor = valor;
    }

    setTitulo(valor) {
        if (!valor)
            throw new CampoRequerido("Título");
        this.titulo = valor;
    }

    setDescripcion(valor) {
        this.descripcion = valor;
    }

    setCategorias(valor) {
        this.categorias = Array.isArray(valor) ? valor : [];
    }

    setPrecio(valor) {
        if (!valor)
            throw new CampoRequerido("Precio");
        this.precio = valor;
    }

    setMoneda(valor) {
        if (!valor)
            throw new CampoRequerido("Moneda");
        if (!esMonedaValida(valor.toLowerCase())) {
            throw new Error(`Tipo de moneda es inválido: ${valor}`);
        }
        this.moneda = valor;
    }

    setStock(valor) {
        this.stock = valor;
    }

    setFotos(valor) {
        this.fotos = Array.isArray(valor) ? valor : [];
    }

    setActivo(valor) {
        this.activo = Boolean(valor);
    }
}