import { ProductoModel } from "../schemas/productoSchema.js";

export class ProductoRepository {

  async buscarPorId(id) {
    const producto = await ProductoModel.findById(id);
    return producto;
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

  async actualizarStock(producto) {
    await ProductoModel.findByIdAndUpdate(producto.id, {
      stock: producto.stock
    });
  }

  async buscarPorOpciones(opciones = {}) {
    const {
      vendedorId, // identificador del vendedor (en español)
      termino, // término de búsqueda: nombre/título, categoría, descripción
      precioMinimo,
      precioMaximo,
      pagina = 1,
      limite = 20,
      orden = { campo: "precio", direccion: "asc" },
    } = opciones;

    // Normalización de números: página y límite
    const numeroPagina = Math.max(Number(pagina) || 1, 1);
    const elementosPorPagina = Math.min(Math.max(Number(limite) || 20, 1), 200);

    // Query base: sólo productos activos
    const consulta = { activo: true };

    // --- FILTRADO POR VENDEDOR (subdocumento vendedor) ---
    if (vendedorId === undefined || vendedorId === null) {
      throw new Error("vendedorId es requerido");
    }
    const vendedorIdComoTexto = String(vendedorId);
    if (mongoose.Types.ObjectId.isValid(vendedorIdComoTexto)) {
      consulta["vendedor._id"] = new mongoose.Types.ObjectId(vendedorIdComoTexto);
    } else {
      // Si no es ObjectId válido, permitimos coincidencia por id, email o nombre (parcial, case-insensitive)
      consulta.$or = [
        { "vendedor.id": vendedorIdComoTexto },
        { "vendedor.email": vendedorIdComoTexto },
        { "vendedor.nombre": new RegExp(escaparRegex(vendedorIdComoTexto), "i") }
      ];
    }

    // --- BÚSQUEDA POR TÉRMINO (titulo/nombre, descripción, categorias.nombre) ---
    if (termino) {
      const terminoSeguro = escaparRegex(termino.trim());
      const expresionRegularTermino = new RegExp(terminoSeguro, "i");

      if (consulta.$or) {
        // Ya existe un $or por vendedor; combinamos vendedor OR con termino OR mediante $and
        const clausulasVendedor = consulta.$or;
        delete consulta.$or;
        consulta.$and = [
          { $or: clausulasVendedor },
          { $or: [
              { titulo: expresionRegularTermino },
              { descripcion: expresionRegularTermino },
              { "categorias.nombre": expresionRegularTermino }
            ]
          }
        ];
      } else {
        consulta.$or = [
          { titulo: expresionRegularTermino },
          { descripcion: expresionRegularTermino },
          { "categorias.nombre": expresionRegularTermino }
        ];
      }
    }

    // --- RANGO DE PRECIOS ---
    if (precioMinimo !== undefined || precioMaximo !== undefined) {
      const consultaPrecio = {};
      if (precioMinimo !== undefined && !Number.isNaN(Number(precioMinimo))) {
        consultaPrecio.$gte = Number(precioMinimo);
      }
      if (precioMaximo !== undefined && !Number.isNaN(Number(precioMaximo))) {
        consultaPrecio.$lte = Number(precioMaximo);
      }
      if (Object.keys(consultaPrecio).length > 0) {
        consulta.precio = consultaPrecio;
      }
    }

    // --- ORDENAMIENTO ---
    const objetoOrden = {};
    if (orden && orden.campo) {
      const direccion = orden.direccion === "desc" ? -1 : 1;
      if (orden.campo === "precio") objetoOrden.precio = direccion;
      else if (orden.campo === "ventas") objetoOrden.ventas = direccion;
      else objetoOrden._id = 1;
    } else {
      objetoOrden._id = 1;
    }

    const desplazamiento = (numeroPagina - 1) * elementosPorPagina;

    // Ejecutar consulta y conteo en paralelo
    const [resultados, totalEncontrados] = await Promise.all([
      ProductoModel.find(consulta).sort(objetoOrden).skip(desplazamiento).limit(elementosPorPagina).lean(),
      ProductoModel.countDocuments(consulta)
    ]);

    const totalPaginas = Math.max(Math.ceil((Number(totalEncontrados) || 0) / elementosPorPagina), 1);

    return {
      data: resultados,
      meta: {
        total: Number(totalEncontrados || 0),
        pagina: numeroPagina,
        limite: elementosPorPagina,
        totalPaginas
      }
    };
  }
}