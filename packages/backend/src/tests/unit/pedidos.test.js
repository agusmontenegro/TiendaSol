import { Pedido } from "../../backend/src/models/entities/pedido/pedido.js";
import { EstadoPedido } from "../../backend/src/models/entities/pedido/estadoPedido.js";
import { Moneda } from "../../backend/src/models/entities/Moneda.js";
import { CampoRequerido } from "../../backend/src/errors/campoRequerido.js";
import { FormatoInvalido } from "../../backend/src/errors/formatoInvalido.js";
import { TransicionInvalida } from "../../backend/src/errors/transicionInvalida.js";

// 🔹 Mocks auxiliares
const mockDireccion = {
  getCalle: () => "Calle Falsa",
  getAltura: () => "123",
  getCiudad: () => "Springfield",
  getProvincia: () => "Buenos Aires",
  getPais: () => "Argentina",
};

const mockProducto = (moneda = "ARS", vendedor = "v1", disponible = true) => ({
  getVendedor: () => vendedor,
  getMoneda: () => moneda,
  estaDisponible: () => disponible,
});

const mockItem = (producto = mockProducto(), cantidad = 1, subTotal = 100) => ({
  getProducto: () => producto,
  getCantidad: () => cantidad,
  subTotal: () => subTotal,
  getDetalle: () => `detalle`,
});

describe("🧩 Dominio - Pedido", () => {
  // -----------------------
  // CREACIÓN Y CONSTRUCTOR
  // -----------------------
  test("lanza error si falta comprador o dirección", () => {
    // Arrange & Act & Assert
    expect(() => new Pedido({})).toThrow(CampoRequerido);
    expect(() => new Pedido({ comprador: {} })).toThrow(CampoRequerido);
  });

  test("crea pedido PENDIENTE con valores iniciales válidos", () => {
    // Arrange
    const pedido = new Pedido({
      comprador: { id: 1 },
      direccionEntrega: mockDireccion,
      moneda: Moneda.ARS,
    });

    // Act
    const estadoInicial = pedido.getEstado();

    // Assert
    expect(estadoInicial).toBe(EstadoPedido.PENDIENTE);
    expect(pedido.getTotal()).toBe(0);
    expect(pedido.getHistorialEstados()).toEqual([]);
  });

  // -----------------------
  // ITEMS Y TOTALES
  // -----------------------
  test("calcula total correctamente", () => {
    // Arrange
    const pedido = new Pedido({
      comprador: { id: 1 },
      direccionEntrega: mockDireccion,
      moneda: Moneda.ARS,
    });
    pedido.agregarItem(mockItem(undefined, 1, 100));
    pedido.agregarItem(mockItem(undefined, 1, 50));

    // Act
    pedido.calcularTotal();

    // Assert
    expect(pedido.getTotal()).toBe(150);
  });

  test("agregarItem incrementa la lista y el total", () => {
    // Arrange
    const pedido = new Pedido({
      comprador: {},
      direccionEntrega: mockDireccion,
      moneda: Moneda.ARS,
    });
    const item = mockItem(mockProducto("ARS"), 2, 200);

    // Act
    pedido.agregarItem(item);
    pedido.calcularTotal();

    // Assert
    expect(pedido.getItems()).toHaveLength(1);
    expect(pedido.getTotal()).toBe(200);
  });

  test("validarStock retorna true si todos los productos tienen stock disponible", () => {
    // Arrange
    const pedido = new Pedido({
      comprador: {},
      direccionEntrega: mockDireccion,
      moneda: Moneda.ARS,
    });
    pedido.agregarItem(mockItem(mockProducto("ARS", "v1", true)));

    // Act
    const resultado = pedido.validarStock();

    // Assert
    expect(resultado).toBe(true);
  });

  // -----------------------
  // MONEDAS Y VENDEDORES
  // -----------------------
  test("tieneMismaMoneda retorna false si hay items con distintas monedas", () => {
    // Arrange
    const pedido = new Pedido({
      comprador: {},
      direccionEntrega: mockDireccion,
      moneda: Moneda.ARS,
    });
    pedido.agregarItem(mockItem(mockProducto("ARS")));
    pedido.agregarItem(mockItem(mockProducto("USD")));

    // Act
    const resultado = pedido.tieneMismaMoneda();

    // Assert
    expect(resultado).toBe(false);
  });

  test("tieneVendedorUnico retorna false si hay distintos vendedores", () => {
    // Arrange
    const pedido = new Pedido({
      comprador: {},
      direccionEntrega: mockDireccion,
      moneda: Moneda.ARS,
    });
    pedido.agregarItem(mockItem(mockProducto("ARS", "v1")));
    pedido.agregarItem(mockItem(mockProducto("ARS", "v2")));

    // Act
    const resultado = pedido.tieneVendedorUnico();

    // Assert
    expect(resultado).toBe(false);
  });

  // -----------------------
  // ESTADOS Y TRANSICIONES
  // -----------------------
  test("actualizarEstado lanza error si el estado es inválido", () => {
    // Arrange
    const pedido = new Pedido({
      comprador: {},
      direccionEntrega: mockDireccion,
      moneda: Moneda.ARS,
    });

    // Act & Assert
    expect(() => pedido.actualizarEstado("INVALIDO", {}, ""))
      .toThrow(FormatoInvalido);
  });

  test("actualizarEstado lanza error si la transición no es válida", () => {
    // Arrange
    const pedido = new Pedido({
      comprador: {},
      direccionEntrega: mockDireccion,
      moneda: Moneda.ARS,
    });
    pedido.estado = EstadoPedido.ENVIADO;

    // Act & Assert
    expect(() => pedido.actualizarEstado(EstadoPedido.PENDIENTE, {}, ""))
      .toThrow(TransicionInvalida);
  });

  test("actualizarEstado cambia correctamente el estado cuando es válido", () => {
    // Arrange
    const pedido = new Pedido({
      comprador: {},
      direccionEntrega: mockDireccion,
      moneda: Moneda.ARS,
    });

    // Act
    pedido.actualizarEstado(EstadoPedido.ENVIADO, { id: "vendedor" }, "OK");

    // Assert
    expect(pedido.getEstado()).toBe(EstadoPedido.ENVIADO);
    expect(pedido.getHistorialEstados().length).toBeGreaterThan(0);
  });
});
