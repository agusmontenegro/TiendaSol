import { Pedido } from "../../models/entities/pedido/pedido.js";
import { PedidoService } from "../../services/pedidoService.js";
import { EstadoPedido } from "../../models/entities/pedido/estadoPedido.js";
import { CampoRequerido } from "../../errors/campoRequerido.js";
import { PermisoDenegado } from "../../errors/permisoDenegado.js";
import { RecursoNoExistente } from "../../errors/recursoNoExistente.js";
import { jest } from "@jest/globals";

// ---------------------------
// Mocks comunes
// ---------------------------
const mockPedidoRepository = {
  buscarPorPagina: jest.fn(),
  contarTodos: jest.fn(),
  crear: jest.fn(),
  buscarPorId: jest.fn(),
  findById: jest.fn(),
  buscarPorUsuario: jest.fn(),
  actualizar: jest.fn(),
};

const mockUsuarioService = {
  buscarPorId: jest.fn(),
  findById: jest.fn(),
};

const mockNotificacionService = {
  notificarSegunEstado: jest.fn(),
  notificarVendedorPedidoCreado: jest.fn(),
  notificarVendedorPedidoCancelado: jest.fn(),
  notificarCompradorPedidoEnviado: jest.fn(),
};

const mockProductoService = {
  buscarPorId: jest.fn(),
  actualizarStock: jest.fn(),
};

// ---------------------------
// Instancia del service
// ---------------------------
let pedidoService;

beforeEach(() => {
  jest.clearAllMocks();
  pedidoService = new PedidoService(
    mockPedidoRepository,
    mockUsuarioService,
    mockNotificacionService,
    mockProductoService
  );
});

// ---------------------------
// TESTS
// ---------------------------

describe("🧩 PedidoService", () => {
  // -----------------------
  // buscarTodos
  // -----------------------
  test("buscarTodos devuelve paginación correcta", async () => {
    // Arrange
    const pedidosMock = [{ id: 1 }, { id: 2 }];
    mockPedidoRepository.buscarPorPagina.mockResolvedValue(pedidosMock);
    mockPedidoRepository.contarTodos.mockResolvedValue(10);

    // Act
    const resultado = await pedidoService.buscarTodos(1, 2, {});

    // Assert
    expect(resultado.data).toEqual(pedidosMock);
    expect(resultado.totalPaginas).toBe(5);
    expect(mockPedidoRepository.buscarPorPagina).toHaveBeenCalled();
  });

  // -----------------------
  // crear
  // -----------------------
  test("crear lanza error si faltan items", async () => {
    // Arrange
    const nuevoPedido = {
      compradorId: "u1",
      direccionEntrega: {},
      moneda: "ARS",
      items: [],
    };
    mockUsuarioService.buscarPorId.mockResolvedValue({ id: "u1" });

    // Act & Assert
    await expect(pedidoService.crear(nuevoPedido)).rejects.toThrow(
      CampoRequerido
    );
  });

  test("crear genera pedido correctamente y notifica al vendedor", async () => {
    // Arrange
    const producto = { id: "p1", precio: 100 };
    const comprador = { id: "u1" };
    const nuevoPedido = {
      compradorId: "u1",
      direccionEntrega: { getCalle: () => "Calle Falsa" },
      moneda: "ARS",
      items: [{ productoId: "p1", cantidad: 2 }],
    };

    mockUsuarioService.buscarPorId.mockResolvedValue(comprador);
    mockProductoService.buscarPorId.mockResolvedValue(producto);
    mockProductoService.actualizarStock.mockResolvedValue();
    mockPedidoRepository.crear.mockResolvedValue({ id: "pedido1" });

    // Act
    const resultado = await pedidoService.crear(nuevoPedido);

    // Assert
    expect(resultado.id).toBe("pedido1");
    expect(mockProductoService.buscarPorId).toHaveBeenCalledWith("p1");
    expect(mockProductoService.actualizarStock).toHaveBeenCalled();
    expect(mockNotificacionService.notificarSegunEstado).toHaveBeenCalled();
  });

  // -----------------------
  // buscarPorId
  // -----------------------
  test("buscarPorId lanza error si el pedido no existe", async () => {
    // Arrange
    mockPedidoRepository.buscarPorId.mockResolvedValue(null);

    // Act & Assert
    await expect(pedidoService.buscarPorId("123")).rejects.toThrow(
      RecursoNoExistente
    );
  });

  test("buscarPorId devuelve el pedido si existe", async () => {
    // Arrange
    const pedido = { id: "p1" };
    mockPedidoRepository.buscarPorId.mockResolvedValue(pedido);

    // Act
    const resultado = await pedidoService.buscarPorId("p1");

    // Assert
    expect(resultado).toEqual(pedido);
  });

  // -----------------------
  // actualizarEstado
  // -----------------------
  test("actualizarEstado lanza error si vendedor intenta cancelar", async () => {
    // Arrange
    const pedido = new Pedido({
      comprador: {},
      direccionEntrega: {},
      moneda: "ARS",
    });
    mockPedidoRepository.buscarPorId.mockResolvedValue(pedido);
    mockUsuarioService.buscarPorId.mockResolvedValue({
      id: "v1",
      tipo: "vendedor",
    });

    const solicitud = {
      estado: EstadoPedido.CANCELADO,
      usuarioId: "v1",
      motivo: "cancelar",
    };
    // Act & Assert
    await expect(
      pedidoService.actualizarEstado("p1", solicitud)
    ).rejects.toThrow(PermisoDenegado);
  });

  test("actualizarEstado actualiza y notifica correctamente cuando se envía", async () => {
    // Arrange
    const pedido = new Pedido({
      comprador: {},
      direccionEntrega: {},
      moneda: "ARS",
    });

    // Estado inicial válido para poder pasar a ENVIADO
    pedido.estado = EstadoPedido.EN_PREPARACION;

    mockPedidoRepository.buscarPorId.mockResolvedValue(pedido);
    mockUsuarioService.buscarPorId.mockResolvedValue({
      id: "v1",
      tipo: "vendedor",
    });
    mockPedidoRepository.actualizar.mockResolvedValue();

    const solicitud = {
      estado: EstadoPedido.ENVIADO,
      usuarioId: "v1",
      motivo: "enviado",
    };

    // Act
    const resultado = await pedidoService.actualizarEstado("p1", solicitud);

    // Assert
    expect(resultado.getEstado()).toBe(EstadoPedido.ENVIADO);
    expect(mockPedidoRepository.actualizar).toHaveBeenCalled();
    expect(mockNotificacionService.notificarSegunEstado).toHaveBeenCalled();
  });
  test("actualizarEstado actualiza y notifica cuando se cancela", async () => {
    // Arrange
    const pedido = new Pedido({
      comprador: {},
      direccionEntrega: {},
      moneda: "ARS",
    });
    mockPedidoRepository.buscarPorId.mockResolvedValue(pedido);
    mockUsuarioService.buscarPorId.mockResolvedValue({
      id: "u1",
      tipo: "comprador",
    });
    mockPedidoRepository.actualizar.mockResolvedValue();

    const solicitud = {
      estado: EstadoPedido.CANCELADO,
      usuarioId: "u1",
      motivo: "cancelado",
    };

    // Act
    const resultado = await pedidoService.actualizarEstado("p1", solicitud);

    // Assert
    expect(resultado.getEstado()).toBe(EstadoPedido.CANCELADO);
    expect(
      mockNotificacionService.notificarSegunEstado
    ).toHaveBeenCalled();
  });
});
