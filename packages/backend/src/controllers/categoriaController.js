import { isValidObjectId } from "mongoose";
import { FormatoInvalido } from "../errors/formatoInvalido.js";
import { CampoRequerido } from "../errors/campoRequerido.js";
import { RecursoNoExistente } from "../errors/recursoNoExistente.js";

export class CategoriaController {
  constructor(categoriaService) {
    this.categoriaService = categoriaService;
  }

  async crear(req, res) {
    const body = req.body;
    const nuevaCategoria = await this.categoriaService.crear(body);
    res.status(201).json(nuevaCategoria);
  }

  async buscarTodos(req, res) {
    const categorias = await this.categoriaService.buscarTodos();
    res.status(200).json(categorias);
  }
  
  async buscarPorId(req, res) {
    const { categoriaId } = req.params;

    if (!categoriaId) throw new CampoRequerido("categoriaId");
    if (!isValidObjectId(categoriaId)) throw new FormatoInvalido("categoriaId");

    const categoria = await this.categoriaService.buscarPorId(categoriaId);

    if (!categoria) throw new RecursoNoExistente("Categoria", categoriaId);

    res.status(200).json(categoria);
  }
}
