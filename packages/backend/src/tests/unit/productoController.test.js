import express from "express";
import request from "supertest";

// Mocketeo el servicio (la factory del mock se mantiene tal como en tu archivo original)
jest.mock("../../services/productoService.js", () => {
  return {
    ProductoService: jest.fn().mockImplementation(() => ({
      listarPorVendedor: jest.fn().mockResolvedValue({
        data: [{ titulo: "Mock Producto" }],
        meta: { total: 1, pagina: 1, limite: 20, totalPaginas: 1 }
      }),
      crear: jest.fn().mockResolvedValue({ _id: "abc", titulo: "Mock Producto" }),
      buscarPorId: jest.fn().mockResolvedValue({ _id: "abc", titulo: "Mock Producto" })
    }))
  };
});

import { ProductoService } from "../../services/productoService.js";
import productoRoutesFactory from "../../routes/productoRoutes.js";

describe("ProductoController routes", () => {
  let app;
  beforeAll(() => {
    app = express();
    app.use(express.json());

    // La factory de rutas recibe una función getController(ControllerClass)
    // que debe devolver una instancia del Controller. Como tu Controller
    // ahora necesita el productoService inyectado, se lo proveemos aquí.
    const getController = (ControllerClass) => new ControllerClass(new ProductoService());

    app.use(productoRoutesFactory(getController));

    // handler de errores para que el test reciba el status/message en JSON
    app.use((err, req, res, next) => {
      res.status(err.status || 500).json({ error: err.message });
    });
  });

  it("GET /productos/:vendedorId responde 200 con estructura data/meta", async () => {
    const vendedorId = "64a3b2f00000000000000001";
    const res = await request(app).get(`/productos/${vendedorId}`).expect(200);

    expect(res.body).toHaveProperty("data");
    expect(res.body).toHaveProperty("meta");
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});
