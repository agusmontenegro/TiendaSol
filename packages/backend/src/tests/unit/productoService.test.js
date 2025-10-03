import { ProductoService } from "../productoService.js";

describe("ProductoService.listarPorVendedor", () => {
  it("lanza 400 si no llega vendedorId (ni email ni nombre)", async () => {
    const service = new ProductoService({ buscar: jest.fn() });
    await expect(service.listarPorVendedor({})).rejects.toMatchObject({ status: 400 });
  });

  it("normaliza parametros y llama al repo", async () => {
    const fakeRepo = { buscar: jest.fn().mockResolvedValue({ data: [], meta: { total: 0, page: 1, limit: 20, totalPages: 1 } }) };
    const service = new ProductoService(fakeRepo);
    const res = await service.listarPorVendedor({
      vendedorId: "64a3b2f00000000000000001",
      q: "auriculares",
      minPrice: "10",
      maxPrice: "100",
      page: "2",
      limit: "5",
      sort: "ventas",
      order: "desc"
    });

    expect(fakeRepo.buscar).toHaveBeenCalledTimes(1);
    const calledWith = fakeRepo.buscar.mock.calls[0][0];
    expect(calledWith.vendedorId).toBe("64a3b2f00000000000000001");
    expect(calledWith.term).toBe("auriculares");
    expect(calledWith.minPrice).toBe(10);
    expect(calledWith.maxPrice).toBe(100);
    expect(calledWith.page).toBe(2);
    expect(calledWith.limit).toBe(5);
    expect(calledWith.sort.field).toBe("ventas");
    expect(calledWith.sort.order).toBe("desc");
    expect(res).toHaveProperty("data");
    expect(res).toHaveProperty("meta");
  });
});
