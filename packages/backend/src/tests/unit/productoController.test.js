import express from "express";
import request from "supertest";
import productoRoutesFactory from "../../routes/productoRoutes.js";
import { ProductoController } from "../../controllers/productoController.js";

class FakeProductoService {
  async crear(body) {
    return { _id: "abc", titulo: body.titulo };
  }

  async buscarPorId(productoId) {
    return { _id: productoId, titulo: "Mock Producto" };
  }

  async buscarTodos(page, limit, filtros) {
    return {
      data: [{ _id: "abc", titulo: "Mock Producto" }],
      meta: { total: 1, pagina: Number(page), limite: Number(limit), totalPaginas: 1 }
    };
  }
}

describe("🛒 ProductoController routes", () => {
  let app;

  beforeAll(() => {
    app = express();
    app.use(express.json());

    const getController = () => new ProductoController(new FakeProductoService());

    app.use("/", productoRoutesFactory(getController));

    app.use((err, req, res, next) => {
      res.status(err.status || 500).json({ error: err.message });
    });
  });

  // test("GET /productos/:vendedorId responde 200 con estructura data/meta", async () => {
  //   const vendedorId = "64a3b2f00000000000000001";
  //   const res = await request(app).get(`/productos/${vendedorId}?page=1&limit=10`).expect(200);

  //   expect(res.body).toHaveProperty("data");
  //   expect(res.body).toHaveProperty("meta");
  //   expect(Array.isArray(res.body.data)).toBe(true);
  //   expect(res.body.meta.total).toBe(1);
  // });

  test("GET /productos responde 200 con estructura paginada", async () => {
    const res = await request(app).get(`/productos?page=1&limit=10`).expect(200);

    expect(res.body).toHaveProperty("data");
    expect(res.body).toHaveProperty("meta");
    expect(res.body.meta.totalPaginas).toBe(1);
  });

  test("GET /productos/:productoId responde 200 con producto", async () => {
    const productoId = "64a3b2f00000000000000001";
    const res = await request(app).get(`/productos/${productoId}`).expect(200);

    expect(res.body).toHaveProperty("_id", productoId);
    expect(res.body).toHaveProperty("titulo", "Mock Producto");
  });

  test("POST /productos responde 201 con producto creado", async () => {
    const body = {
      vendedorId: "64a3b2f00000000000000001",
      titulo: "Nuevo Producto"
    };

    const res = await request(app).post("/productos").send(body).expect(201);

    expect(res.body).toHaveProperty("_id");
    expect(res.body).toHaveProperty("titulo", "Nuevo Producto");
  });
});
