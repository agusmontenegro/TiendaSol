import { ProductoModel } from "../schemas/ProductoSchema.js";

export class ProductoRepository {
    constructor(productoMapper) {
        this.productoMapper = productoMapper;
    }

    async buscarPorId(id) {
        const documento = await ProductoModel.findById(id).lean();
        return this.productoMapper.mapToProducto(documento);
    }

    async buscarTodos(filtros) {
        const { nombre, tipo } = filtros;
        const query = {}
        if (nombre) query.nombre = nombre
        if (tipo) query.tipo = tipo

        const productos = await ProductoModel.find(query)

        return this.productoMapper.mapToProductos(productos);;
    }

    async buscarPorPagina(page, limit, filtros) {
        const { nombre, tipo } = filtros;
        const query = {}
        if (nombre) query.nombre = nombre
        if (tipo) query.tipo = tipo

        const skip = (page - 1) * limit
        const productos = await ProductoModel.find(query).limit(limit).skip(skip)
        return this.productoMapper.mapToProductos(productos)
    }

    async contarTodos() {
        const cantidadProductos = await ProductoModel.estimatedDocumentCount()
        return cantidadProductos;
    }

    async crear(producto) {
        const nuevoDocumento = await ProductoModel.create(producto);
        return this.productoMapper.mapToProducto(nuevoDocumento);
    }

    async eliminar(id) {
        const productoEliminado = await ProductoModel.findByIdAndDelete(id)
        return this.productoMapper.mapToProducto(productoEliminado);;
    }
}