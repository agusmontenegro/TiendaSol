import express from "express";
import request from "supertest";

jest.mock("../../services/productoService.js", () => {
  return {
    ProductoService: jest.fn().mockImplementation(() => ({
      listarPorVendedor: jest.fn().mockResolvedValue({
        data: [{ titulo: "Mock Producto" }],
        meta: { total: 1, page: 1, limit: 20, totalPages: 1 }
      }),
      crear: jest.fn().mockResolvedValue({ _id: "abc", titulo: "Mock Producto" }),
      buscarPorId: jest.fn().mockResolvedValue({ _id: "abc", titulo: "Mock Producto" })
    }))
  };
});

import productoRoutesFactory from "../../routes/productoRoutes.js";

describe("ProductoController routes", () => {
  let app;
  beforeAll(() => {
    app = express();
    app.use(express.json());
    const getController = (ControllerClass) => new ControllerClass();
    app.use(productoRoutesFactory(getController));
    app.use((err, req, res, next) => {
      res.status(500).json({ error: err.message });
    });
  });

  it("GET /productos requiere vendedorId (query) y responde 200 con estructura", async () => {
    const res = await request(app).get("/productos?vendedorId=64a3b2f00000000000000001").expect(200);
    expect(res.body).toHaveProperty("data");
    expect(res.body).toHaveProperty("meta");
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});
