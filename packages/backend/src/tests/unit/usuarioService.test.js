import { UsuarioService } from "../../services/usuarioService.js";
import { RecursoNoExistente } from "../../errors/recursoNoExistente.js";
import { jest } from '@jest/globals';

describe("usuarioService", () => {
    let service;
    let repoMock;
    let pedidoServiceMock;

    beforeEach(() => {
        repoMock = {
            buscarPorPagina: jest.fn(),
            contarTodos: jest.fn(),
            buscarPorId: jest.fn(),
            actualizar: jest.fn(),
            crear: jest.fn(),
            eliminar: jest.fn()
        };

        pedidoServiceMock = {
            buscarPorUsuario: jest.fn()
        };

        service = new UsuarioService(repoMock, pedidoServiceMock);
    });

    test("buscarTodos devuelve paginación correcta", async () => {
        repoMock.buscarPorPagina.mockResolvedValue([{ nombre: "agus test" }]);
        repoMock.contarTodos.mockResolvedValue(20);

        const resultado = await service.buscarTodos(1, 10, {});

        expect(resultado.total).toBe(20);
        expect(resultado.totalPaginas).toBe(2);
        expect(resultado.data).toHaveLength(1);
    });

    test("buscarPorId lanza error si no existe", async () => {
        repoMock.buscarPorId.mockResolvedValue(null);
        await expect(service.buscarPorId("id123")).rejects.toThrow(RecursoNoExistente);
    });

    test("buscarPorId devuelve usuario si existe", async () => {
        repoMock.buscarPorId.mockResolvedValue({ nombre: "agus test" });
        const usuario = await service.buscarPorId("id123");
        expect(usuario.nombre).toBe("agus test");
    });

    test("crear instancia y guarda usuario", async () => {
        const nuevo = { nombre: "agus test", tipo: "comprador" };
        repoMock.crear.mockResolvedValue({ ...nuevo });

        const resultado = await service.crear(nuevo);
        expect(resultado.nombre).toBe("agus test");
        expect(repoMock.crear).toHaveBeenCalled();
    });

    test("actualizar lanza error si usuario no existe", async () => {
        repoMock.buscarPorId.mockResolvedValue(null);
        await expect(service.actualizar("id123", {})).rejects.toThrow(RecursoNoExistente);
    });

    test("actualizar modifica campos y guarda", async () => {
        const usuario = { nombre: "agus test", email: "agustest@mail.com", telefono: "123", tipo: "comprador" };
        repoMock.buscarPorId.mockResolvedValue({ ...usuario });
        repoMock.actualizar.mockResolvedValue({ ...usuario, nombre: "agus test actualizado" });

        const resultado = await service.actualizar("id123", { nombre: "agus test actualizado" });
        expect(resultado.nombre).toBe("agus test actualizado");
        expect(repoMock.actualizar).toHaveBeenCalled();
    });

    test("eliminar lanza error si no existe", async () => {
        repoMock.eliminar.mockResolvedValue(null);
        await expect(service.eliminar("id123")).rejects.toThrow(RecursoNoExistente);
    });

    test("eliminar devuelve usuario eliminado", async () => {
        repoMock.eliminar.mockResolvedValue({ nombre: "Eliminado" });
        const resultado = await service.eliminar("id123");
        expect(resultado.nombre).toBe("Eliminado");
    });

    test("obtenerHistorialPedidos busca usuario y pedidos", async () => {
        const usuario = { id: "u1", nombre: "Agus test" };
        repoMock.buscarPorId.mockResolvedValue(usuario);
        pedidoServiceMock.buscarPorUsuario.mockResolvedValue(["pedido1", "pedido2"]);

        const historial = await service.obtenerHistorialPedidos("u1");
        expect(historial).toHaveLength(2);
        expect(pedidoServiceMock.buscarPorUsuario).toHaveBeenCalledWith(usuario);
    });
});
