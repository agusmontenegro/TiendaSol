import { isValidObjectId } from "mongoose";
import { ProductoModel } from "../schemas/ProductoSchema.js";

export class ProductoRepository {
  async buscarPorId(id) {
    const producto = await ProductoModel.findById(id);
    return producto;
  }

  async buscarTodos(filtros) {
    const query = this._crearQuery(filtros);
    const productos = await query.lean().exec();
    return productos;
  }

  async buscarPorPagina(page, limit, filtros) {
    const numeroPagina = Math.max(Number(page) || 1, 1);
    const elementosPorPagina = Math.min(Math.max(Number(limit) || 20, 1), 200);

    const desplazamiento = (numeroPagina - 1) * elementosPorPagina;
    const query = this._crearQuery(filtros);

    const productos = await query
      .skip(desplazamiento)
      .limit(elementosPorPagina)
      .exec();
    return productos;
  }

  async contarTodos(filtros) {
    const query = this._crearQuery(filtros);
    const cantidadProductos = await query.countDocuments().exec();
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

  async actualizarStock(producto) {
    await ProductoModel.findByIdAndUpdate(producto.id, {
      stock: producto.stock,
    });
  }

  async actualizar(producto) {
    return await producto.save(); 
  }

  _crearQuery(filtros) {
    const {
      vendedorId,
      categorias,
      termino,
      activo = true,
      precioMinimo,
      precioMaximo,
      orden,
    } = filtros;
    let queryBuilder = ProductoModel.find({ activo });

    if (vendedorId && isValidObjectId(vendedorId)) {
      const vendedorQuery = ProductoModel.findByVendedor(vendedorId);
      queryBuilder.merge(vendedorQuery);
    }
    if (categorias && categorias.every((cat) => isValidObjectId(cat))) {
      const categoryQuery = ProductoModel.findByCategories(categorias);
      queryBuilder.merge(categoryQuery);
    }

    if (termino) {
      const terminoSeguro = String(termino).trim();
      const textQuery = ProductoModel.findByText(terminoSeguro);
      queryBuilder.merge(textQuery);
    }

    if (precioMinimo && !Number.isNaN(Number(precioMinimo))) {
      const precioMinQuery = ProductoModel.findPrecioMin(Number(precioMinimo));
      queryBuilder.merge(precioMinQuery);
    }

    if (precioMaximo && !Number.isNaN(Number(precioMaximo))) {
      const precioMaxQuery = ProductoModel.findPrecioMax(Number(precioMaximo));
      queryBuilder.merge(precioMaxQuery);
    }

    let objetoOrden = { _id: 1 };
    switch (orden) {
      case "precio-asc":
        objetoOrden = { precio: 1 };
        break;
      case "precio-desc":
        objetoOrden = { precio: -1 };
        break;
      case "titulo-asc":
        objetoOrden = { titulo: 1 };
        break;
      case "titulo-desc":
        objetoOrden = { titulo: -1 };
        break;
      case "most-recent":
        objetoOrden = { _id: -1 };
        break;
      default:
        objetoOrden = { _id: 1 };
    }
    return queryBuilder.sort(objetoOrden);
  }
}
