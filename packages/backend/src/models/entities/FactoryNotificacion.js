import { EstadoPedido } from "./Pedido.js"
import { Notificacion } from "./Notificacion.js"
import crypto from "crypto";

export class FactoryNotificacion {
    constructor() { }

    crearSegunEstadoPedido(estado) {
        switch (estado.toLowerCase()) {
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
        if (!pedido) {
            throw new Error("Pedido inválido.");
        }

        const mensaje = this.crearSegunEstadoPedido(pedido.estado);

        return new Notificacion({
            id: crypto.randomUUID(),
            usuarioDestino: pedido.comprador,
            mensaje: mensaje,
            fechaAlta: new Date()
        });
    }
}