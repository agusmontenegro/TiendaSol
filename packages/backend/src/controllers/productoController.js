import { isValidObjectId } from "mongoose";
import { FormatoInvalido } from "../errors/formatoInvalido.js";
import { CampoRequerido } from "../errors/campoRequerido.js";
import { RecursoNoExistente } from "../errors/recursoNoExistente.js";

export class ProductoController {
  constructor(productoService) {
    this.productoService = productoService;
  }

  async crear(req, res) {
    const body = req.body;

    if (!body.vendedorId) throw new CampoRequerido("vendedorId");

    if (!isValidObjectId(body.vendedorId))
      throw new FormatoInvalido("vendedorId");

    const nuevoProducto = await this.productoService.crear(body);
    res.status(201).json(nuevoProducto);
  }

  async buscarPorId(req, res) {
    const { productoId } = req.params;

    if (!productoId) throw new CampoRequerido("productoId");
    if (!isValidObjectId(productoId)) throw new FormatoInvalido("productoId");

    const producto = await this.productoService.buscarPorId(productoId);

    if (!producto) throw new RecursoNoExistente("Producto", productoId);

    res.status(200).json(producto);
  }

  async buscarTodos(req, res) {
    const { page = 1, limit = 10, categorias, ...filtros } = req.query;
    const arrayCats = categorias
      ? Array.isArray(categorias)
        ? categorias
        : [categorias]
      : undefined;
    const productosPaginados = await this.productoService.buscarTodos(
      page,
      limit,
      { categorias: arrayCats, ...filtros }
    );
    res.status(200).json(productosPaginados);
  }
}
