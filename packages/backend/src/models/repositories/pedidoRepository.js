import { PedidoModel } from "../schemas/PedidoSchema.js";

export class PedidoRepository {
    async buscarPorId(id) {
        const documento = await PedidoModel.findById(id).lean();
        return documento;
    }

    async buscarTodos(filtros) {
        const { nombre, tipo } = filtros;
        const query = {}
        if (nombre) query.nombre = nombre
        if (tipo) query.tipo = tipo

        const productos = await PedidoModel.find(query)

        return productos;
    }

    async buscarPorPagina(page, limit, filtros) {
        const { nombre, tipo } = filtros;
        const query = {}
        if (nombre) query.nombre = nombre
        if (tipo) query.tipo = tipo

        const skip = (page - 1) * limit
        const productos = await PedidoModel.find(query).limit(limit).skip(skip)
        return productos
    }

    async contarTodos() {
        const cantidadProductos = await PedidoModel.estimatedDocumentCount()
        return cantidadProductos;
    }

    async crear(pedido) {
        const nuevoDocumento = await PedidoModel.create(pedido);
        return nuevoDocumento
    }

    async eliminar(id) {
        const productoEliminado = await PedidoModel.findByIdAndDelete(id)
        return productoEliminado;
    }

}