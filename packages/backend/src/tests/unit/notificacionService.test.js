import { NotificacionService } from "../../services/notificacionService.js";
import { EstadoPedido } from "../../models/entities/pedido/estadoPedido.js";
import { CampoRequerido } from "../../errors/campoRequerido.js";
import { FormatoInvalido } from "../../errors/formatoInvalido.js";
import { RecursoNoExistente } from "../../errors/recursoNoExistente.js";
import { jest } from '@jest/globals';

describe("NotificacionService", () => {
    let service;
    let factoryMock;
    let repoMock;

    beforeEach(() => {
        factoryMock = {
            crearPedidoCreadoParaVendedor: jest.fn(),
            crearPedidoConfirmadoParaComprador: jest.fn(),
            crearPedidoEnviadoParaComprador: jest.fn(),
            crearPedidoCanceladoParaVendedor: jest.fn()
        };

        repoMock = {
            buscarPorPagina: jest.fn(),
            contarTodos: jest.fn(),
            buscarPorId: jest.fn(),
            actualizar: jest.fn(),
            crear: jest.fn(),
            eliminar: jest.fn()
        };

        service = new NotificacionService(factoryMock, repoMock);
    });

    //obtenerPorUsuario
    test("lanza error si usuarioId está vacío", async () => {
        await expect(service.obtenerPorUsuario(null, 1, 10)).rejects.toThrow(CampoRequerido);
    });

    test("lanza error si usuarioId es inválido", async () => {
        await expect(service.obtenerPorUsuario("abc", 1, 10)).rejects.toThrow(FormatoInvalido);
    });

    test("devuelve notificaciones paginadas correctamente", async () => {
        repoMock.buscarPorPagina.mockResolvedValue([{ mensaje: "Hola" }]);
        repoMock.contarTodos.mockResolvedValue(20);

        const resultado = await service.obtenerPorUsuario("507f1f77bcf86cd799439011", 1, 10);

        expect(resultado.total).toBe(20);
        expect(resultado.totalPaginas).toBe(2);
        expect(resultado.data).toHaveLength(1);
    });

    //marcarComoLeida
    test("lanza error si notificacionId es inválido", async () => {
        await expect(service.marcarComoLeida("abc")).rejects.toThrow(FormatoInvalido);
    });

    test("lanza error si notificación no existe", async () => {
        repoMock.buscarPorId.mockResolvedValue(null);
        await expect(service.marcarComoLeida("507f1f77bcf86cd799439011")).rejects.toThrow(RecursoNoExistente);
    });

    test("marca como leída y actualiza", async () => {
        const mockNoti = { marcarComoLeida: jest.fn() };
        repoMock.buscarPorId.mockResolvedValue(mockNoti);
        repoMock.actualizar.mockResolvedValue({ leida: true });

        const resultado = await service.marcarComoLeida("507f1f77bcf86cd799439011");

        expect(mockNoti.marcarComoLeida).toHaveBeenCalled();
        expect(resultado.leida).toBe(true);
    });

    //notificarSegunEstado
    test("ejecuta acción correcta según estado", async () => {
        factoryMock.crearPedidoConfirmadoParaComprador.mockReturnValue({
            usuarioDestino: "u1", mensaje: "Confirmado"
        });
        repoMock.crear.mockResolvedValue({ mensaje: "Confirmado" });

        await service.notificarSegunEstado({}, EstadoPedido.CONFIRMADO);

        expect(factoryMock.crearPedidoConfirmadoParaComprador).toHaveBeenCalled();
        expect(repoMock.crear).toHaveBeenCalled();
    });

    //buscarPorId y eliminar
    test("buscarPorId lanza error si no existe", async () => {
        repoMock.buscarPorId.mockResolvedValue(null);
        await expect(service.buscarPorId("507f1f77bcf86cd799439011")).rejects.toThrow(RecursoNoExistente);
    });

    test("eliminar lanza error si no existe", async () => {
        repoMock.eliminar.mockResolvedValue(null);
        await expect(service.eliminar("507f1f77bcf86cd799439011")).rejects.toThrow(RecursoNoExistente);
    });

    test("eliminar devuelve notificación eliminada", async () => {
        repoMock.eliminar.mockResolvedValue({ mensaje: "Eliminada" });
        const resultado = await service.eliminar("507f1f77bcf86cd799439011");
        expect(resultado.mensaje).toBe("Eliminada");
    });
});
