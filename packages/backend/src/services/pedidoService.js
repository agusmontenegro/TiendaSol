import { RecursoNoExistente } from "../errors/recursoNoExistente.js";
import { CampoRequerido } from "../errors/campoRequerido.js";
import { Pedido } from "../models/entities/pedido/pedido.js";
import { EstadoPedido } from "../models/entities/pedido/estadoPedido.js";
import { ItemPedido } from "../models/entities/pedido/itemPedido.js";
import { EstadoPedido } from "../models/entities/pedido/estadoPedido.js";
import { PermisoDenegado } from "../errors/permisoDenegado.js";
import { CampoInconsistente } from "../errors/campoInconsistente.js";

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

     const pedido = new Pedido({
      comprador,
      direccionEntrega: nuevoPedidoJSON.direccionEntrega,
      moneda: nuevoPedidoJSON.moneda
    });

    //Verifico que cada uno de los items existan  y si existen los agrego  
    
    if (!Array.isArray(nuevoPedidoJSON.items) || nuevoPedidoJSON.items.length === 0)
      throw new CampoRequerido("items")

    if (!pedido.tieneMismaMoneda())
      throw new CampoInconsistente("moneda","todos los productos deben tener la misma moneda");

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

    //Bajo stock
    await this.productoService.actualizarStock(pedido)

    const pedidoCreado = await this.pedidoRepository.crear(pedido);

    await this.notificacionService.notificarVendedorPedidoCreado(pedidoCreado);

    return pedidoCreado;
  }

  async buscarPorId(id) {
    const pedido = await this.pedidoRepository.buscarPorId(id);

    if (!pedido)
      throw new RecursoNoExistente("Pedido", id);

    return pedido;
  }

  async buscarPorUsuario(usuario){
    return await this.pedidoRepository.buscarPorUsuario(usuario);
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
    if(estado === EstadoPedido.CANCELADO){
      await this.notificacionService.notificarVendedorPedidoCancelado(pedido);
    }
    // notificar al comprado si se envio
    else if(estado === EstadoPedido.ENVIADO){
      await this.notificacionService.notificarCompradorPedidoEnviado(pedido);
    }

    return pedido;
  }
}