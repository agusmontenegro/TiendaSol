import { PedidoModel } from "../schemas/PedidoSchema.js";

export class PedidoRepository {
  async buscarPorId(pedidoId) {
    return await PedidoModel.findById(pedidoId);
  }
  async obtenerVendedorDePedido(pedidoId) {
    return await PedidoModel.findById(pedidoId, {
      _id: 0,
      "items.producto": { vendedor: 1 },
    });
  }
  async obtenerCompradorDePedido(pedidoId) {
    return await PedidoModel.findById(pedidoId, {
      _id: 0,
      comprador: 1,
    });
  }

  async buscarTodos(filtros) {
    const { nombre, tipo } = filtros;
    const query = {};

    if (nombre) query.nombre = nombre;

    if (tipo) query.tipo = tipo;

    const pedidos = await PedidoModel.find(query);

    return pedidos;
  }

  async buscarPorPagina(page, limit, filtros) {
    const { nombre, tipo } = filtros;
    const query = {};

    if (nombre) query.nombre = nombre;

    if (tipo) query.tipo = tipo;

    const skip = (page - 1) * limit;
    const pedidos = await PedidoModel.find(query).limit(limit).skip(skip);
    return pedidos;
  }

  async contarTodos() {
    const cantidadProductos = await PedidoModel.estimatedDocumentCount();
    return cantidadProductos;
  }

  async crear(pedido) {
    const nuevoPedido = await PedidoModel.create(pedido);
    return nuevoPedido;
  }

  async eliminar(id) {
    const pedidoEliminado = await PedidoModel.findByIdAndDelete(id);
    return pedidoEliminado;
  }

  async buscarPorUsuario(usuarioId) {
    return await PedidoModel.findByComprador(usuarioId);
  }

  async buscarPorVendedor(usuarioId){
        return await PedidoModel.findByVendedor(usuarioId);
  }


  async actualizar(pedido) {
    return await PedidoModel.findOneAndUpdate(
      { _id: pedido.id },
      {
        estado: pedido.estado,
        historialEstados: pedido.historialEstados,
      },
      {
        new: true,
        runValidators: true,
        upsert: false,
      }
    );
  }
}
