import { ProductoModel } from "../schemas/ProductoSchema.js";

export class ProductoRepository {
  async buscarPorId(id) {
    const documento = await ProductoModel.findById(id).lean();
    return documento;
  }

  async buscarTodos(filtros) {
    const { nombre, tipo } = filtros;
    const query = {};
    if (nombre) query.nombre = nombre;
    if (tipo) query.tipo = tipo;

    const productos = await ProductoModel.find(query);

    return productos;
  }

  async buscarPorPagina(page, limit, filtros) {
    const { nombre, tipo } = filtros;
    const query = {};
    if (nombre) query.nombre = nombre;
    if (tipo) query.tipo = tipo;

    const skip = (page - 1) * limit;
    const productos = await ProductoModel.find(query).limit(limit).skip(skip);
    return productos;
  }

  async contarTodos() {
    const cantidadProductos = await ProductoModel.estimatedDocumentCount();
    return cantidadProductos;
  }

  async crear(producto) {
    const nuevoDocumento = await ProductoModel.create(producto);
    return nuevoDocumento;
  }

  async eliminar(id) {
    const productoEliminado = await ProductoModel.findByIdAndDelete(id);
    return productoEliminado;
  }
}
