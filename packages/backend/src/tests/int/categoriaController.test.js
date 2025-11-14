import express from "express";
import request from "supertest";
import categoriaRoutesFactory from "../../routes/categoriaRoutes.js";
import { CategoriaController } from "../../controllers/categoriaController.js";

class FakeCategoriaService {
  async crear(body) {
    return { _id: "64a3b2f00000000000000001", nombre: body.nombre, descripcion: body.descripcion };
  }

  async buscarTodos() {
    return [
      { _id: "64a3b2f00000000000000001", nombre: "Electrónica", descripcion: "Productos electrónicos" },
      { _id: "64a3b2f00000000000000002", nombre: "Ropa", descripcion: "Prendas de vestir" },
      { _id: "64a3b2f00000000000000003", nombre: "Libros", descripcion: "Libros diversos" }
    ];
  }

  async buscarPorId(categoriaId) {
    if (categoriaId === "64a3b2f00000000000000001") {
      return { _id: "64a3b2f00000000000000001", nombre: "Electrónica", descripcion: "Productos electrónicos" };
    }
    return null;
  }
}

describe("CategoriaController routes", () => {
  let app;

  beforeAll(() => {
    app = express();
    app.use(express.json());

    const getController = () => new CategoriaController(new FakeCategoriaService());

    app.use("/", categoriaRoutesFactory(getController));

    // Middleware de manejo de errores
    app.use((err, req, res, next) => {
      res.status(err.status || 500).json({ error: err.message });
    });
  });

  describe("GET /categorias", () => {
    test("responde 200 con array de categorías", async () => {
      const res = await request(app).get("/categorias").expect(200);

      expect(Array.isArray(res.body)).toBe(true);
      expect(res.body.length).toBe(3);
      expect(res.body[0]).toHaveProperty("_id");
      expect(res.body[0]).toHaveProperty("nombre");
      expect(res.body[0]).toHaveProperty("descripcion");
    });

    test("verifica estructura correcta de categorías en la respuesta", async () => {
      const res = await request(app).get("/categorias").expect(200);

      const categoria = res.body[0];
      expect(categoria._id).toBe("64a3b2f00000000000000001");
      expect(categoria.nombre).toBe("Electrónica");
      expect(categoria.descripcion).toBe("Productos electrónicos");
      
      // Verifica que hay más categorías
      expect(res.body.length).toBeGreaterThan(1);
    });

    test("verifica que todas las categorías tienen estructura correcta", async () => {
      const res = await request(app).get("/categorias").expect(200);

      res.body.forEach((categoria) => {
        expect(categoria).toHaveProperty("_id");
        expect(categoria).toHaveProperty("nombre");
        expect(categoria).toHaveProperty("descripcion");
        expect(typeof categoria.nombre).toBe("string");
        expect(typeof categoria.descripcion).toBe("string");
      });
    });
  });

  describe("GET /categorias/:categoriaId", () => {
    test("responde 200 con categoría específica usando ID válido", async () => {
      const res = await request(app).get("/categorias/64a3b2f00000000000000001").expect(200);

      expect(res.body).toHaveProperty("_id", "64a3b2f00000000000000001");
      expect(res.body).toHaveProperty("nombre", "Electrónica");
      expect(res.body).toHaveProperty("descripcion", "Productos electrónicos");
    });

    test("valida estructura de respuesta para categoría específica", async () => {
      const res = await request(app).get("/categorias/64a3b2f00000000000000001").expect(200);

      const categoria = res.body;
      expect(Object.keys(categoria).length).toBeGreaterThan(0);
      expect(typeof categoria._id).toBe("string");
      expect(typeof categoria.nombre).toBe("string");
    });
  });


});
