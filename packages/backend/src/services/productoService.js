import { RecursoNoExistente } from "../errors/recursoNoExistente.js";
import { Producto } from "../models/entities/producto/producto.js";

export class ProductoService {

    constructor(productoRepository,
        usuarioService) {
        this.productoRepository = productoRepository;
        this.usuarioService = usuarioService;
    }

    async crear(nuevoProductoJSON) {
        var vendedorGuardado = await this.usuarioService.buscarPorId(nuevoProductoJSON.vendedorId);

        const nuevoProducto = new Producto({
            vendedor: vendedorGuardado,
            titulo: nuevoProductoJSON.titulo,
            descripcion: nuevoProductoJSON.descripcion,
            precio: nuevoProductoJSON.precio,
            moneda: nuevoProductoJSON.moneda,
            stock: nuevoProductoJSON.stock,
            activo: nuevoProductoJSON.activo,
        });

        const productoGuardado = await this.productoRepository.crear(nuevoProducto);
        return productoGuardado;
    }

    async hayStock(id, cantidad) {
        const producto = await this.buscarPorId(id);
        return producto.estaDisponible(cantidad);
    }

    async buscarPorId(id) {
        const producto = await this.productoRepository.buscarPorId(id);

        if (!producto)
            throw new RecursoNoExistente("Producto", id);

        return producto;
    }

    async actualizarStock(producto) {
        await this.productoRepository.actualizarStock(producto);
    }

    async listarPorVendedor(params = {}) {
    const {
      vendedorId,
      vendedorEmail,
      vendedorNombre,
      q,
      minPrice,
      maxPrice,
      page = 1,
      limit = 20,
      sort = "precio",
      order = "ascendente",
    } = params;

    // Preferimos vendedorId; si no, usamos email o nombre
    const vendedroElegido = vendedorId || vendedorEmail || vendedorNombre;
    if (!vendedroElegido) {
      const err = new Error("vendedorId (o vendedorEmail/vendedorNombre) es requerido");
      err.status = 400;
      throw err;
    }

    const opciones = {
      vendedorId: vendedroElegido,
      term: q,
      minPrice: minPrice !== undefined ? (Number.isNaN(Number(minPrice)) ? undefined : Number(minPrice)) : undefined,
      maxPrice: maxPrice !== undefined ? (Number.isNaN(Number(maxPrice)) ? undefined : Number(maxPrice)) : undefined,
      page: Number(page) || 1,
      limit: Number(limit) || 20,
      sort: {
        field: sort === "ventas" || sort === "mas_vendido" ? "ventas" : "precio",
        order: order === "descendente" ? "descendente" : "ascendente"
      }
    };

    return this.productoRepository.buscarPorOpciones(opciones);
  }
}