import { Pedido } from "../models/entities/Pedido/pedido.js";

export class PedidoMapper {
  mapToPedido(dataObject) {
    if (!dataObject) return null;
    const {
      comprador,
      items,
      total,
      moneda,
      direccionEntrega,
      estado,
      fechaDeCreacion,
      historialEstados,
    } = dataObject;

    const pedidoData = {
      comprador,
      items,
      total,
      moneda,
      direccionEntrega,
      estado,
      fechaDeCreacion,
      historialEstados,
    };
    const pedido = new Pedido(pedidoData);
    pedido.id = dataObject._id ? dataObject._id.toString() : null;
    return pedido;
  }
  mapToNotificaciones(dataObjects) {
    if (!dataObjects || !Array.isArray(dataObjects)) return [];
    return dataObjects.map(this.mapToPedido.bind(this));
  }
}
