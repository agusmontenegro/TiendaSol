import { Notificacion } from "./notificacion.js"
import { CampoRequerido } from "../../../errors/campoRequerido.js";

export class FactoryNotificacion {
    constructor(locale, locales) {
        this.locale = locale
        this.locales = locales
    }

    getLocales() {
        return this.locales;
    }

    getLocale() {
        return this.locale;
    }

    setLocale(valor) {
        if (!valor)
            throw new CampoRequerido("Locale");
        this.locale = valor;
    }

    setLocales(valor) {
        if (!valor)
            throw new CampoRequerido("Locales");
        this.locales = valor;
    }

    crearSegunEstadoPedido(estado) {
        if (!(this.locale in this.locales))
            throw new Error(`Error al crearSegunEstadoPedido. Locale no soportado: ${this.locale}`);

        const selectedLocale = this.locales[this.locale]

        if (!(estado in selectedLocale))
            throw new Error(`Error al crearSegunEstadoPedido. Estado no reconocido: ${estado}`);

        return selectedLocale[estado]
    }

    crearSegunPedido(pedido) {
        if (!pedido)
            throw new CampoRequerido("pedido");

        return new Notificacion({
            usuarioDestino: pedido.comprador,
            mensaje: this.crearSegunEstadoPedido(pedido.estado),
            fechaAlta: new Date().toISOString()
        });
    }

    crearPedidoCreadoParaVendedor(pedido) {
        if (!pedido)
            throw new CampoRequerido("Pedido inválido.");

        const etiquetas = this.locales[this.locale].etiquetas;
        const estadoMensaje = this.crearSegunEstadoPedido("pendiente");

        const comprador = pedido.getComprador().getNombre();
        const productos = pedido.getDetalleProductos();
        const direccion = pedido.getDireccion();
        const total = pedido.getTotal();
        const moneda = pedido.getMoneda();

        const mensaje = `
            ${estadoMensaje}
            ${etiquetas.comprador}: ${comprador}
            ${etiquetas.productos}: ${productos}
            ${etiquetas.total}: ${total} ${moneda}
            ${etiquetas.direccion}: ${direccion}
        `.trim();

        const vendedor = pedido.items[0].getProducto().getVendedor();

        return new Notificacion({
            usuarioDestino: vendedor,
            mensaje,
            fechaAlta: new Date()
        });
    }
}