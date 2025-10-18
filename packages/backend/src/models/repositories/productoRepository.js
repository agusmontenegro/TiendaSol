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

  _crearQuery(filtros) {
    const {
      vendedorId,
      categoryId,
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
    if (categoryId && isValidObjectId(categoryId)) {
      const categoryQuery = ProductoModel.findByCategory(categoryId);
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
    if (orden && orden.campo) {
      const direccion = orden.direccion === "desc" ? -1 : 1;
      if (orden.campo === "precio") objetoOrden.precio = direccion;
      // if (orden.campo === "ventas") objetoOrden.ventas = direccion;
    }
    return queryBuilder.sort(objetoOrden);
  }
}
