import { Notificacion } from "./notificacion"
import crypto from "crypto"

export const NotificationLocale = {
    en: {
        "pendiente": "Your order is pending confirmation.",
        "confirmado": "Your order has been confirmed.",
        "en_preparacion": "Your order is in preparation.",
        "enviado": "Your order is being shipped.",
        "entregado": "Your order has been delivered.",
        "cancelado": "Your order was canceled."
    },
    es: {
        "pendiente": "Tu pedido está pendiente de confirmación.",
        "confirmado": "Tu pedido fue confirmado.",
        "en_preparacion": "Tu pedido está en preparación.",
        "enviado": "Tu pedido está siendo enviado.",
        "entregado": "Tu pedido fue entregado.",
        "cancelado": "Tu pedido fue cancelado.",
    }
}


export class FactoryNotificacion {
    constructor(locale) {
        this.locale = locale
    }

    crearSegunEstadoPedido(estado) {
        if (!(this.locale in NotificationLocale)) throw new Error(`Error al crearSegunEstadoPedido. Locale no soportado: ${this.locale}`);
        const selectedLocale = NotificationLocale[this.locale]
        if (!(estado in selectedLocale)) throw new Error(`Error al crearSegunEstadoPedido. Estado no reconocido: ${estado}`);
        return selectedLocale[estado]
    }

    crearSegunPedido(pedido) {
        if (!pedido) throw new Error("Pedido inválido.");

        return new Notificacion({
            id: crypto.randomUUID(),
            usuarioDestino: pedido.comprador.email,
            mensaje: this.crearSegunEstadoPedido(pedido.estado),
            fechaAlta: new Date().toISOString()
        });
    }
}