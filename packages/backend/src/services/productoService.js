import { RecursoNoExistente } from "../errors/recursoNoExistente.js";
import { StockInsuficiente } from "../errors/stockInsuficiente.js";
import { Producto } from "../models/entities/producto/producto.js";

export class ProductoService {
  constructor(productoRepository, usuarioService, categoriaService) {
    this.productoRepository = productoRepository;
    this.usuarioService = usuarioService;
    this.categoriaService = categoriaService;
  }

  async crear(nuevoProductoJSON, fotos, vendedorId) {
    var vendedorGuardado = await this.usuarioService.buscarPorId(
      vendedorId
    );

    const nuevoProducto = new Producto({
      vendedor: vendedorGuardado,
      titulo: nuevoProductoJSON.titulo,
      descripcion: nuevoProductoJSON.descripcion,
      precio: nuevoProductoJSON.precio,
      moneda: nuevoProductoJSON.moneda,
      stock: nuevoProductoJSON.stock,
      activo: nuevoProductoJSON.activo,
    });

    const categoriaPromises = nuevoProductoJSON.categorias.map(cId => 
      this.categoriaService.buscarPorId(cId)
    );
    
    const categoriasEncontradas = await Promise.all(categoriaPromises);
    categoriasEncontradas.forEach(categoria => {
      if (categoria) {
         nuevoProducto.agregarCategoria(categoria);
      }
    });

    fotos.forEach(foto => nuevoProducto.agregarFoto(foto));
    
    const productoGuardado = await this.productoRepository.crear(nuevoProducto);
    return productoGuardado;
  }

  async actualizar(productoId, datosActualizadosJSON, fotosNuevasPaths) {
    const productoExistente = await this.buscarPorId(productoId); 

    productoExistente.titulo = datosActualizadosJSON.titulo ?? productoExistente.titulo;
    productoExistente.descripcion = datosActualizadosJSON.descripcion ?? productoExistente.descripcion;
    productoExistente.precio = datosActualizadosJSON.precio ?? productoExistente.precio;
    productoExistente.moneda = datosActualizadosJSON.moneda ?? productoExistente.moneda;
    productoExistente.stock = datosActualizadosJSON.stock ?? productoExistente.stock;
    
    if (datosActualizadosJSON.activo !== undefined) {
        productoExistente.activo = datosActualizadosJSON.activo === 'true' || datosActualizadosJSON.activo === true;
    }

    if (datosActualizadosJSON.categorias && Array.isArray(datosActualizadosJSON.categorias)) {
        if (productoExistente.limpiarCategorias) { 
          productoExistente.limpiarCategorias(); 
        } else {
          productoExistente.categorias = []; 
        }
        
        const categoriaPromises = datosActualizadosJSON.categorias.map(cId => 
            this.categoriaService.buscarPorId(cId)
        );
        
        const categoriasEncontradas = await Promise.all(categoriaPromises);
        categoriasEncontradas.forEach(categoria => {
            if (categoria) {
                productoExistente.agregarCategoria(categoria);
            }
        });
    }

    if (fotosNuevasPaths && fotosNuevasPaths.length > 0) {
        fotosNuevasPaths.forEach(fotoPath => productoExistente.agregarFoto(fotoPath));
    }
    
    const productoActualizado = await this.productoRepository.actualizar(productoExistente);
    return productoActualizado;
  }

  async hayStock(id, cantidad) {
    const producto = await this.buscarPorId(id);
    return producto.estaDisponible(cantidad);
  }

  async buscarPorId(id) {
    const producto = await this.productoRepository.buscarPorId(id);

    if (!producto) throw new RecursoNoExistente("Producto", id);

    return producto;
  }

  async actualizarStock(pedido) {
    if (!pedido.validarStock()) {
      throw new StockInsuficiente();
    }
    for (const item of pedido.items) {
      const producto = item.getProducto();
      producto.reducirStock(item.getCantidad());
      await this.productoRepository.actualizarStock(producto);
    }
  }

  async buscarTodos(page, limit, filtros) {
    const numeroPagina = Math.max(Number(page), 1);
    const elementosXPagina = Math.min(Math.max(Number(limit), 1), 100);
    const [productos, total] = await Promise.all([
      this.productoRepository.buscarPorPagina(
        numeroPagina,
        elementosXPagina,
        filtros
      ),
      this.productoRepository.contarTodos(filtros),
    ]);

    const totalPaginas = Math.ceil(total / elementosXPagina);

    return {
      pagina: numeroPagina,
      perPage: elementosXPagina,
      total: total,
      totalPaginas: totalPaginas,
      data: productos,
    };
  }
}