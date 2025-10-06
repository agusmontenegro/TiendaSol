import { ProductoService } from "../../services/productoService";
import { jest } from "@jest/globals";

describe("ProductoService.listarPorVendedor", () => {
  it("normaliza parametros y llama al repo (buscarPorOpciones)", async () => {
    const RepoFalso = {
      buscarPorPagina: jest.fn().mockResolvedValue({
        data: [],
        meta: { total: 0, pagina: 1, limite: 20, totalPaginas: 1 },
      }),
      contarTodos: jest.fn().mockResolvedValue({
        data: [],
        meta: 0,
      }),
    };

    const service = new ProductoService(RepoFalso);

    // Llamo con los nombres que tu implementación de service espera
    const res = await service.buscarTodos("2", "5", {
      vendedorId: "64a3b2f00000000000000001",
      termino: "auriculares",
      precioMinimo: "10",
      precioMaximo: "100",
      orden: { campo: "ventas", direccion: "desc" },
    });

    expect(RepoFalso.buscarPorPagina).toHaveBeenCalledTimes(1);

    const paginaArg = RepoFalso.buscarPorPagina.mock.calls[0][0];
    const limiteArg = RepoFalso.buscarPorPagina.mock.calls[0][1];
    const filtrosArg = RepoFalso.buscarPorPagina.mock.calls[0][2];
    expect(paginaArg).toBe(2);
    expect(limiteArg).toBe(5);
    expect(filtrosArg.vendedorId).toBe("64a3b2f00000000000000001");
    expect(filtrosArg.termino).toBe("auriculares");
    expect(filtrosArg.precioMinimo).toBe("10");
    expect(filtrosArg.precioMaximo).toBe("100");
    expect(filtrosArg.orden).toBeDefined();
    expect(filtrosArg.orden.campo).toBe("ventas");
    expect(filtrosArg.orden.direccion).toBe("desc");
    expect(res).toHaveProperty("pagina");
    expect(res).toHaveProperty("perPage");
    expect(res).toHaveProperty("total");
    expect(res).toHaveProperty("totalPaginas");
    expect(res).toHaveProperty("data");
  });
});
