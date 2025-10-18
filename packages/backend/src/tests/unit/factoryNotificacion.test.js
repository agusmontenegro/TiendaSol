import { FactoryNotificacion } from "../../models/entities/notificacion/factoryNotificacion.js";
import { CampoRequerido } from "../../errors/campoRequerido.js";
import { EstadoPedido } from "../../models/entities/pedido/estadoPedido.js";

describe("factoryNotificacion", () => {
    let factory;
    const localesMock = {
        es: {
            pendiente: "Pedido pendiente",
            confirmado: "Pedido confirmado",
            enviado: "Pedido enviado",
            cancelado: "Pedido cancelado",
            etiquetas: {
                comprador: "Comprador",
                productos: "Productos",
                total: "Total",
                direccion: "Dirección"
            }
        }
    };

    beforeEach(() => {
        factory = new FactoryNotificacion("es", localesMock);
    });

    //seteo de locales
    test("getLocale y getLocales funcionan correctamente", () => {
        expect(factory.getLocale()).toBe("es");
        expect(factory.getLocales()).toEqual(localesMock);
    });

    test("setLocale lanza error si es vacío", () => {
        expect(() => factory.setLocale("")).toThrow(CampoRequerido);
    });

    test("setLocales lanza error si es vacío", () => {
        expect(() => factory.setLocales(null)).toThrow(CampoRequerido);
    });

    //crearSegunEstadoPedido
    test("lanza error si locale no está soportado", () => {
        const f = new FactoryNotificacion("en", localesMock);
        expect(() => f.crearSegunEstadoPedido("pendiente")).toThrow("Locale no soportado");
    });

    test("lanza error si estado no está definido en el locale", () => {
        expect(() => factory.crearSegunEstadoPedido("desconocido")).toThrow("Estado no reconocido");
    });

    test("devuelve mensaje correcto según estado", () => {
        const mensaje = factory.crearSegunEstadoPedido("pendiente");
        expect(mensaje).toBe("Pedido pendiente");
    });

    //crearSegunPedido
    test("lanza error si pedido es null", () => {
        expect(() => factory.crearSegunPedido(null)).toThrow(CampoRequerido);
    });

    test("crea notificación para comprador si estado del pedido es confirmado", () => {
        const pedidoMock = {
            estado: EstadoPedido.CONFIRMADO,
            comprador: "comprador1"
        };

        const noti = factory.crearSegunPedido(pedidoMock);
        expect(noti.usuarioDestino).toBe("comprador1");
        expect(noti.mensaje).toBe("Pedido confirmado");
    });

    test("crea notificación para vendedor si estado es cancelado", () => {
        const pedidoMock = {
            estado: EstadoPedido.CANCELADO,
            items: [
                {
                    producto: { vendedor: "vendedor1" }
                }
            ]
        };

        const noti = factory.crearSegunPedido(pedidoMock);
        expect(noti.usuarioDestino).toBe("vendedor1");
        expect(noti.mensaje).toBe("Pedido cancelado");
    });

    //crearPedidoCreadoParaVendedor
    test("crea notificación detallada para vendedor", () => {
        const pedidoMock = {
            getComprador: () => ({ getNombre: () => "Juan" }),
            getDetalleProductos: () => "Producto A, Producto B",
            getDireccion: () => "Calle Falsa 123",
            getTotal: () => 500,
            getMoneda: () => "ARS",
            items: [
                {
                    getProducto: () => ({ getVendedor: () => "vendedor1" })
                }
            ]
        };

        const noti = factory.crearPedidoCreadoParaVendedor(pedidoMock);
        expect(noti.usuarioDestino).toBe("vendedor1");
        expect(noti.mensaje).toContain("Pedido pendiente");
        expect(noti.mensaje).toContain("Juan");
        expect(noti.mensaje).toContain("Producto A, Producto B");
        expect(noti.mensaje).toContain("500 ARS");
        expect(noti.mensaje).toContain("Calle Falsa 123");
    });
});
