import { Notificacion } from "../../models/entities/notificacion/notificacion.js";
import { CampoRequerido } from "../../errors/campoRequerido.js";

describe("Dominio - Notificacion", () => {
    const usuarioMock = { id: "u1" };

    test("lanza error si falta usuarioDestino", () => {
        expect(() => new Notificacion({ mensaje: "Hola" }))
            .toThrow(CampoRequerido);
    });

    test("lanza error si falta mensaje", () => {
        expect(() => new Notificacion({ usuarioDestino: usuarioMock }))
            .toThrow(CampoRequerido);
    });

    test("crea correctamente una notificación válida", () => {
        const noti = new Notificacion({
            usuarioDestino: usuarioMock,
            mensaje: "Hola mundo"
        });

        expect(noti.getUsuarioDestino()).toBe(usuarioMock);
        expect(noti.getMensaje()).toBe("Hola mundo");
        expect(noti.getLeida()).toBe(false);
        expect(noti.getFechaAlta()).toBeInstanceOf(Date);
    });

    test("marcarComoLeida cambia estado y fecha", () => {
        const noti = new Notificacion({
            usuarioDestino: usuarioMock,
            mensaje: "Hola mundo"
        });

        noti.marcarComoLeida();

        expect(noti.getLeida()).toBe(true);
        expect(noti.fechaLeida).toBeInstanceOf(Date);
    });

    test("setUsuarioDestino lanza error si es null", () => {
        const noti = new Notificacion({
            usuarioDestino: usuarioMock,
            mensaje: "Hola mundo"
        });

        expect(() => noti.setUsuarioDestino(null)).toThrow(CampoRequerido);
    });

    test("setMensaje lanza error si es vacío", () => {
        const noti = new Notificacion({
            usuarioDestino: usuarioMock,
            mensaje: "Hola mundo"
        });

        expect(() => noti.setMensaje("")).toThrow(CampoRequerido);
    });

    test("setLeida convierte a boolean", () => {
        const noti = new Notificacion({
            usuarioDestino: usuarioMock,
            mensaje: "Hola mundo"
        });

        noti.setLeida("true");
        expect(noti.getLeida()).toBe(true);

        noti.setLeida("");
        expect(noti.getLeida()).toBe(false);
    });
});
