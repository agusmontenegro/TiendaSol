import { PedidoModel } from "../schemas/PedidoSchema.js";

export class PedidoRepository {
    constructor(pedidoMapper) {
        this.pedidoMapper = pedidoMapper;
    }

    async buscarPorId(id) {
        const documento = await PedidoModel.findById(id).lean();
        return this.pedidoMapper.mapToPedido(documento);
    }

    async buscarTodos(filtros) {
        const { nombre, tipo } = filtros;
        const query = {}
        if (nombre) query.nombre = nombre
        if (tipo) query.tipo = tipo

        const productos = await PedidoModel.find(query)

        return this.pedidoMapper.mapToPedidos(productos);;
    }

    async buscarPorPagina(page, limit, filtros) {
        const { nombre, tipo } = filtros;
        const query = {}
        if (nombre) query.nombre = nombre
        if (tipo) query.tipo = tipo

        const skip = (page - 1) * limit
        const productos = await PedidoModel.find(query).limit(limit).skip(skip)
        return this.pedidoMapper.mapToPedidos(productos)
    }

    async contarTodos() {
        const cantidadProductos = await PedidoModel.estimatedDocumentCount()
        return cantidadProductos;
    }

    async crear(pedido) {
        const nuevoDocumento = await PedidoModel.create(pedido);
        return this.pedidoMapper.mapToPedido(nuevoDocumento);
    }

    async eliminar(id) {
        const productoEliminado = await PedidoModel.findByIdAndDelete(id)
        return this.pedidoMapper.mapToPedido(productoEliminado);;
    }
    
}