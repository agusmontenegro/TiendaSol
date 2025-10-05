import { RecursoNoExistente } from "../errors/recursoNoExistente.js";
import { Categoria } from "../models/entities/producto/categoria.js";

export class CategoriaService {

  constructor(categoriaRepository) {
    this.categoriaRepository = categoriaRepository;
  }

  async buscarTodos() {
    const categorias = await this.categoriaRepository.buscarTodos();
    return categorias;
  }

  async buscarPorId(id) {
    const categoria = await this.categoriaRepository.buscarPorId(id);

    if (!categoria)
      throw new RecursoNoExistente("Categoria", id);

    return categoria;
  }

  async crear(nuevaCategoriaJSON) {
    const nuevaCategoria = new Categoria({
      nombre: nuevaCategoriaJSON.nombre,
    });

    const categoriaGuardada = await this.categoriaRepository.crear(nuevaCategoria);
    return categoriaGuardada;
  }
}
