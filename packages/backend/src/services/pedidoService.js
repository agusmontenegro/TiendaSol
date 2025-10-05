import { RecursoNoExistente } from "../errors/recursoNoExistente.js";
import { CampoRequerido } from "../errors/campoRequerido.js";
import { Pedido } from "../models/entities/pedido/pedido.js";
import { EstadoPedido } from "../models/entities/pedido/estadoPedido.js";
import { ItemPedido } from "../models/entities/pedido/itemPedido.js";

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

  //Crea un pedido PENDIENTE notificando al vendedor y actualizando stock de items
  async crear(nuevoPedidoJSON) {

    const comprador = await this.usuarioService.buscarPorId(nuevoPedidoJSON.compradorId);

    //Verifico que cada uno de los items existan    
    const itemsInexistentes = [];

    if (!Array.isArray(nuevoPedidoJSON.items) || nuevoPedidoJSON.items.length === 0)
      throw new CampoRequerido("items")

    for (const item of nuevoPedidoJSON.items) {
      try {
        await this.productoService.buscarPorId(item.productoId);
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

    const pedido = new Pedido({
      comprador,
      direccionEntrega: nuevoPedidoJSON.direccionEntrega,
      moneda: nuevoPedidoJSON.moneda
    });

    for (const itemData of nuevoPedidoJSON.items) {
      const producto = await this.productoService.buscarPorId(itemData.productoId);

      const item = new ItemPedido({
        producto,
        cantidad: itemData.cantidad,
        precioUnitario: producto.precio
      });

      pedido.agregarItem(item);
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

  async confirmar(id) {
    const pedido = await this.pedidoRepository.buscarPorId(id);

    if (!pedido)
      throw new RecursoNoExistente("Pedido", id);

    pedido.setEstado(EstadoPedido.CONFIRMADO)
    const pedidoConfirmado = await this.pedidoRepository.actualizar(pedido);

    await this.notificacionService.notificarPedidoConfirmado(pedidoConfirmado);

    return pedidoConfirmado;
  }

  async preparar(id) {
    const pedido = await this.pedidoRepository.buscarPorId(id);

    if (!pedido)
      throw new RecursoNoExistente("Pedido", id);

    pedido.setEstado(EstadoPedido.EN_PREPARACION)
    const pedidoPreparado = await this.pedidoRepository.actualizar(pedido);

    //No se si hace falta, no lo aclara en el tp
    //await this.notificacionService.notificarPedidoPreparado(pedidoPreparado);

    return pedidoPreparado;
  }

  async enviar(id) {
    const pedido = await this.pedidoRepository.buscarPorId(id);

    if (!pedido)
      throw new RecursoNoExistente("Pedido", id);

    pedido.setEstado(EstadoPedido.ENVIADO)
    const pedidoEnviado = await this.pedidoRepository.actualizar(pedido);

    await this.notificacionService.notificarPedidoEnviado(pedidoEnviado);

    return pedidoEnviado;
  }

  async entregar(id) {
    const pedido = await this.pedidoRepository.buscarPorId(id);

    if (!pedido)
      throw new RecursoNoExistente("Pedido", id);

    pedido.setEstado(EstadoPedido.ENTREGADO)
    const pedidoEntregado = await this.pedidoRepository.actualizar(pedido);

    //No se si hace falta, no lo aclara en el tp
    //await this.notificacionService.notificarPedidoEntregado(pedidoEntregado);

    return pedidoEntregado;
  }

  async cancelar(id) {
    const pedido = await this.pedidoRepository.buscarPorId(id);

    if (!pedido)
      throw new RecursoNoExistente("Pedido", id);

    pedido.setEstado(EstadoPedido.CANCELADO)
    const pedidoCancelado = await this.pedidoRepository.actualizar(pedido);

    await this.notificacionService.notificarPedidoCancelado(pedidoCancelado);

    return pedidoCancelado;
  }

}