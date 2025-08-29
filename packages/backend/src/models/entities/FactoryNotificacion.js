import { EstadoPedido } from "./Pedido"

export class FactoryNotificacion {
    constructor() { }

    crearSegunEstadoPedido(estado) {
        switch (estado) {
            case EstadoPedido.PENDIENTE:
                return "El pedido esta pendiente de confirmación."
            case EstadoPedido.CONFIRMADO:
                return "El pedido fue confirmado."
            case EstadoPedido.EN_PREPARACION:
                return "El pedido está en preparación."
            case EstadoPedido.ENVIADO:
                return "El pedido está siendo enviado."
            case EstadoPedido.ENTREGADO:
                return "El pedido fue entregado."
            case EstadoPedido.CANCELADO:
                return "El pedido fue cancelado."

            default:
                throw new Error(`Error al crearNotificacion. Estado no reconocido: ${estado}`);
        }
    }

    crearSegunPedido(pedido) {

    }
}