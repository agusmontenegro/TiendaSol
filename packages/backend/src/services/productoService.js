import { RecursoNoExistente } from "../errors/recursoNoExistente.js";
import { StockInsuficiente } from "../errors/stockInsuficiente.js";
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

    async actualizarStock(pedido) {
        if (!pedido.validarStock()) {
            throw new StockInsuficiente();
        }
        for (const item of pedido.items) {
            const producto = item.getProducto();
            producto.reducirStock(item.getCantidad());
        }
        await this.productoRepository.actualizarStock(producto);
    }
}