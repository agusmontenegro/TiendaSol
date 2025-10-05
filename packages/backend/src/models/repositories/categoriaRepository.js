import { CategoriaModel } from "../schemas/CategoriaSchema.js";

export class CategoriaRepository {
  async buscarTodos() {
    const categoria = await CategoriaModel.find();
    return categoria;
  }
  async buscarPorId(id) {
    const categoria = await CategoriaModel.findById(id);
    return categoria;
  }

  async crear(categoria) {
    const nuevaCategoria = await CategoriaModel.create(categoria);
    return nuevaCategoria;
  }
}
