import { Usuario } from "../../models/entities/usuario/usuario.js";
import { CampoRequerido } from "../../errors/campoRequerido.js";
import { FormatoInvalido } from "../../errors/formatoInvalido.js";
import { TipoUsuario } from "../../models/entities/usuario/tipoUsuario.js";

describe("usuario", () => {
    test("lanza error si falta nombre", () => {
        expect(() => new Usuario({ tipo: "comprador" })).toThrow(CampoRequerido);
    });

    test("lanza error si falta tipo", () => {
        expect(() => new Usuario({ nombre: "Agus" })).toThrow(CampoRequerido);
    });

    test("lanza error si tipo es inválido", () => {
        expect(() => new Usuario({ nombre: "Agus", tipo: "invitado" })).toThrow(FormatoInvalido);
    });

    test("crea usuario válido con valores opcionales", () => {
        const usuario = new Usuario({ nombre: "Agus", tipo: "comprador" });

        expect(usuario.getNombre()).toBe("Agus");
        expect(usuario.getTipo()).toBe("comprador");
        expect(usuario.getEmail()).toBeNull();
        expect(usuario.getTelefono()).toBeNull();
        expect(usuario.getFechaAlta()).toBeInstanceOf(Date);
    });

    test("esComprador devuelve true si tipo es COMPRADOR", () => {
        const usuario = new Usuario({ nombre: "Agus", tipo: TipoUsuario.COMPRADOR });
        expect(usuario.esComprador()).toBe(true);
    });

    test("esComprador devuelve false si tipo es VENDEDOR", () => {
        const usuario = new Usuario({ nombre: "Agus", tipo: TipoUsuario.VENDEDOR });
        expect(usuario.esComprador()).toBe(false);
    });

    test("setEmail y setTelefono actualizan correctamente", () => {
        const usuario = new Usuario({ nombre: "Agus", tipo: "comprador" });

        usuario.setEmail("Agus@gmail.com");
        usuario.setTelefono("123456");

        expect(usuario.getEmail()).toBe("Agus@gmail.com");
        expect(usuario.getTelefono()).toBe("123456");
    });

    test("setTipo lanza error si es vacío o inválido", () => {
        const usuario = new Usuario({ nombre: "Agus", tipo: "vendedor" });

        expect(() => usuario.setTipo("")).toThrow(CampoRequerido);
        expect(() => usuario.setTipo("invitado")).toThrow(FormatoInvalido);
    });

    test("setTipo actualiza correctamente si es válido", () => {
        const usuario = new Usuario({ nombre: "Agus", tipo: "comprador" });
        usuario.setTipo("admin");
        expect(usuario.getTipo()).toBe("admin");
    });

    test("setFechaAlta actualiza correctamente", () => {
        const usuario = new Usuario({ nombre: "Agus", tipo: "comprador" });
        const nuevaFecha = new Date("2020-01-01");

        usuario.setFechaAlta(nuevaFecha);
        expect(usuario.getFechaAlta()).toEqual(nuevaFecha);
    });
});
