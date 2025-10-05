import { RecursoNoExistente } from "../errors/recursoNoExistente.js";
import { CampoRequerido } from "../errors/campoRequerido.js";
import { Pedido } from "../models/entities/pedido/pedido.js";
import { ItemPedido } from "../models/entities/pedido/itemPedido.js";
import { EstadoPedido } from "../models/entities/pedido/estadoPedido.js";
import { PermisoDenegado } from "../errors/permisoDenegado.js";

export class PedidoService {

  constructor(pedidoRepository,
    usuarioService,
    notificacionService,
    productoService) {
    this.pedidoRepository = pedidoRepository
    this.usuarioService = usuarioService
    this.notificacionService = notificacionService
    this.productoService = productoService
  }

  async buscarTodos(page, limit, filtros) {
    const numeroPagina = Math.max(Number(page), 1);
    const elementosXPagina = Math.min(Math.max(Number(limit), 1), 100);

    const pedidos = await this.pedidoRepository.buscarPorPagina(
      numeroPagina,
      elementosXPagina,
      filtros
    );

    const total = await this.pedidoRepository.contarTodos();
    const totalPaginas = Math.ceil(total / elementosXPagina);

    return {
      pagina: numeroPagina,
      perPage: elementosXPagina,
      total: total,
      totalPaginas: totalPaginas,
      data: pedidos,
    };
  }

  async crear(nuevoPedidoJSON) {

    const comprador = await this.usuarioService.buscarPorId(nuevoPedidoJSON.compradorId);

     const pedido = new Pedido({
      comprador,
      direccionEntrega: nuevoPedidoJSON.direccionEntrega,
      moneda: nuevoPedidoJSON.moneda
    });

    //Verifico que cada uno de los items existan    
    const itemsInexistentes = [];
    
    if (!Array.isArray(nuevoPedidoJSON.items) || nuevoPedidoJSON.items.length === 0)
      throw new CampoRequerido("items")

    for (const item of nuevoPedidoJSON.items) {
      try {
        await this.productoService.buscarPorId(item.productoId);

      const item = new ItemPedido({
        producto,
        cantidad: itemData.cantidad,
        precioUnitario: producto.precio
      });

      pedido.agregarItem(item);
      }
      catch (error) {
        if (error instanceof RecursoNoExistente)
          itemsInexistentes.push(item);
        else
          throw error;
      }
    }

    if (itemsInexistentes.length > 0) {
      throw new Error(`Los siguientes productos no tienen stock suficiente: ${itemsInexistentes.map(i => i.productoId).join(", ")}`);
    }

   

    for (const itemData of nuevoPedidoJSON.items) {
      const producto = await this.productoService.buscarPorId(itemData.productoId);

    }

    pedido.calcularTotal();

    if (!pedido.validarStock()) {
      throw new Error("Uno o más productos no tienen stock suficiente");
    }

    //Bajo stock
    for (const item of pedido.items) {
      const producto = item.getProducto();
      producto.reducirStock(item.getCantidad());

      await this.productoService.actualizarStock(item);
    }

    if (!pedido.tieneVendedorUnico())
      throw new Error("Todos los productos deben pertenecer al mismo vendedor");

    if (!pedido.tieneMismaMoneda())
      throw new Error("Todos los productos deben tener la misma moneda");

    const pedidoCreado = await this.pedidoRepository.crear(pedido);

    //Este metodo devuelve una notificacion pero decido no usarlo ahora
    await this.notificacionService.notificarVendedorPedidoCreado(pedidoCreado);

    return pedidoCreado;
  }

  async buscarPorId(id) {
    const pedido = await this.pedidoRepository.buscarPorId(id);

    if (!pedido)
      throw new RecursoNoExistente("Pedido", id);

    return pedido;
  }

  async actualizarEstado(solicitudDeActualizacion){
    const { pedidoId, estado, usuarioId, motivo } = solicitudDeActualizacion;

    const pedido = await this.pedidoRepository.findById(pedidoId);
    const usuario = await this.usuarioService.findById(usuarioId);

    // chequear que 
    if(usuario.tipoUsuario === "VENDEDOR" && estado == EstadoPedido.CANCELADO){
      throw new PermisoDenegado(usuario.tipoUsuario, "cancelar un pedido");
    }
    else if(usuario.tipoUsuario === "COMPRADOR" && estado === EstadoPedido.ENVIADO){
      throw new PermisoDenegado(usuario.tipoUsuario, "marcar como enviado un pedido");
    }

    pedido.actualizarEstado(estado, usuario, motivo);
    await this.pedidoRepository.actualizar(pedido);
    // notificar al vendedor si se cancelo
    await this.notificacionService.notificarVendedorPedidoCancelado(pedido);
    // notificar al comprado si se envio
    await this.notificacionService.notificarCompradorPedidoEnviado(pedidoCreado);

    return pedido;
  }
}