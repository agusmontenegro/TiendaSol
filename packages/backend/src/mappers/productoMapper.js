import { Producto } from "../models/entities/Producto/producto.js";

export class ProductoMapper {
  mapToProducto(dataObject) {
    if (!dataObject) return null;
    const {
      vendedor,
      titulo,
      descripcion,
      categorias,
      precio,
      moneda,
      stock,
      fotos,
      activo,
    } = dataObject;

    const productoData = {
      vendedor,
      titulo,
      descripcion,
      categorias,
      precio,
      moneda,
      stock,
      fotos,
      activo,
    };
    const producto = new Producto(productoData);
    producto.id = dataObject._id ? dataObject._id.toString() : null;
    return producto;
  }
  mapToProductos(dataObjects) {
    if (!dataObjects || !Array.isArray(dataObjects)) return [];
    return dataObjects.map(this.mapToProducto.bind(this));
  }
}
