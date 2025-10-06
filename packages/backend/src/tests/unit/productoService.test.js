import { ProductoService } from "../../services/productoService";
import { jest } from "@jest/globals";

describe("ProductoService.listarPorVendedor", () => {
  it("lanza 400 si no llega vendedorId (ni email ni nombre)", async () => {
    // le paso un repo falso pero sin vendedorId en opciones
    const service = new ProductoService({ buscarPorOpciones: jest.fn() });
    await expect(service.listarPorVendedor({})).rejects.toMatchObject({ status: 400 });
  });

  it("normaliza parametros y llama al repo (buscarPorOpciones)", async () => {
    const RepoFalso = {
      buscarPorOpciones: jest.fn().mockResolvedValue({
        data: [],
        meta: { total: 0, pagina: 1, limite: 20, totalPaginas: 1 }
      })
    };

    // Instancio el service pasando el repo falso
    const service = new ProductoService(RepoFalso);

    // Llamo con los nombres que tu implementación de service espera
    const res = await service.listarPorVendedor({
      vendedorId: "64a3b2f00000000000000001",
      termino: "auriculares",
      precioMinimo: "10",
      precioMaximo: "100",
      pagina: "2",
      limite: "5",
      orden: { campo: "ventas", direccion: "desc" }
    });

    expect(RepoFalso.buscarPorOpciones).toHaveBeenCalledTimes(1);

    const calledWith = RepoFalso.buscarPorOpciones.mock.calls[0][0];

    expect(calledWith.vendedorId).toBe("64a3b2f00000000000000001");
    expect(calledWith.termino).toBe("auriculares");
    expect(calledWith.precioMinimo).toBe(10);
    expect(calledWith.precioMaximo).toBe(100);
    expect(calledWith.pagina).toBe(2);
    expect(calledWith.limite).toBe(5);
    expect(calledWith.orden).toBeDefined();
    expect(calledWith.orden.campo).toBe("ventas");
    expect(calledWith.orden.direccion).toBe("desc");
    expect(res).toHaveProperty("data");
    expect(res).toHaveProperty("meta");
  });
});
