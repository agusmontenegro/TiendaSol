import { PedidoModel } from "../schemas/pedidoSchema.js";

export class PedidoRepository {
    async buscarPorId(id) {
        const pedido = await PedidoModel.findById(id);
        return pedido;
    }

    async buscarTodos(filtros) {
        const { nombre, tipo } = filtros;
        const query = {}

        if (nombre)
            query.nombre = nombre

        if (tipo)
            query.tipo = tipo

        const pedidos = await PedidoModel.find(query)

        return pedidos;
    }

    async buscarPorPagina(page, limit, filtros) {
        const { nombre, tipo } = filtros;
        const query = {}

        if (nombre)
            query.nombre = nombre

        if (tipo)
            query.tipo = tipo

        const skip = (page - 1) * limit
        const pedidos = await PedidoModel.find(query).limit(limit).skip(skip)
        return pedidos
    }

    async contarTodos() {
        const cantidadProductos = await PedidoModel.estimatedDocumentCount()
        return cantidadProductos;
    }

    async crear(pedido) {
        const nuevoPedido = await PedidoModel.create(pedido);
        return nuevoPedido
    }

    async eliminar(id) {
        const pedidoEliminado = await PedidoModel.findByIdAndDelete(id)
        return pedidoEliminado;
    }

    async actualizar(pedido) {
        return await PedidoModel.findOneAndUpdate(
            { _id: pedido.id },
            pedido,
            {
                new: true,
                runValidators: true,
                upsert: false
            });
    }

}