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
            await this.productoRepository.actualizarStock(producto);
        }
    }

    async buscarTodos(page, limit, filtros) {
        const numeroPagina = Math.max(Number(page), 1);
        const elementosXPagina = Math.min(Math.max(Number(limit), 1), 100);

        const productos = await this.productoRepository.buscarPorPagina(
            numeroPagina,
            elementosXPagina,
            filtros
        );

        const total = await this.productoRepository.contarTodos();
        const totalPaginas = Math.ceil(total / elementosXPagina);

        return {
            pagina: numeroPagina,
            perPage: elementosXPagina,
            total: total,
            totalPaginas: totalPaginas,
            data: productos,
        };
    }

    async listarPorVendedor(opciones = {}) {
        const {
        vendedorId,
        termino,
        precioMinimo,
        precioMaximo,
        pagina = 1,
        limite = 20,
        orden = { campo: "precio", direccion: "asc" },
        } = opciones;

        if (!vendedorId) {
        const err = new Error("vendedorId es requerido");
        err.status = 400;
        throw err;
        }

        const opcionesRepo = {
        vendedorId,
        termino: termino,
        precioMinimo: precioMinimo !== undefined ? (Number.isNaN(Number(precioMinimo)) ? undefined : Number(precioMinimo)) : undefined,
        precioMaximo: precioMaximo !== undefined ? (Number.isNaN(Number(precioMaximo)) ? undefined : Number(precioMaximo)) : undefined,
        pagina: Number(pagina) || 1,
        limite: Number(limite) || 20,
        orden: {
            campo: orden && orden.campo ? orden.campo : "precio",
            direccion: orden && orden.direccion === "desc" ? "desc" : "asc"
        }
        };

        return this.productoRepository.buscarPorOpciones(opcionesRepo);
    }
}