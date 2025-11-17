import { RecursoNoExistente } from "../errors/recursoNoExistente.js";
import { CampoRequerido } from "../errors/campoRequerido.js";
import { Pedido } from "../models/entities/pedido/pedido.js";
import { EstadoPedido } from "../models/entities/pedido/estadoPedido.js";
import { ItemPedido } from "../models/entities/pedido/itemPedido.js";
import { PermisoDenegado } from "../errors/permisoDenegado.js";
import { CampoInconsistente } from "../errors/campoInconsistente.js";
import { TipoUsuario } from "../models/entities/usuario/tipoUsuario.js";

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

  async buscarTodos(page, limit, filtros, usuario) {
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


    for (const itemData of nuevoPedidoJSON.items) {
      const producto = await this.productoService.buscarPorId(itemData.productoId);

      const item = new ItemPedido({
        producto,
        cantidad: itemData.cantidad,
        precioUnitario: producto.precio
      });

      pedido.agregarItem(item);
    }

    //Verifico que cada uno de los items existan  y si existen los agrego 
    if (!Array.isArray(nuevoPedidoJSON.items) || nuevoPedidoJSON.items.length === 0)
      throw new CampoRequerido("items")

    pedido.calcularTotal();

    await this.productoService.actualizarStock(pedido)
    const pedidoCreado = await this.pedidoRepository.crear(pedido);
    await this.notificacionService.notificarSegunEstado(pedidoCreado, pedidoCreado.estado);

    return pedidoCreado;
  }

  async buscarPorId(id) {
    const pedido = await this.pedidoRepository.buscarPorId(id);

    if (!pedido)
      throw new RecursoNoExistente("Pedido", id);

    return pedido;
  }

  async buscarPorUsuario(usuarioId) {
    return await this.pedidoRepository.buscarPorUsuario(usuarioId);
  }

  async buscarPorVendedor(usuarioId) {
    return await this.pedidoRepository.buscarPorVendedor(usuarioId);
  }

  async actualizarEstado(pedidoId, solicitudDeActualizacion, usuarioSolicitador) {
    const { estado, motivo } = solicitudDeActualizacion;

    const pedido = await this.pedidoRepository.buscarPorId(pedidoId);
    const usuario = await this.usuarioService.buscarPorId(usuarioSolicitador.id);

    if (!pedido) {
      throw new RecursoNoExistente("Pedido", pedidoId);
    }

    if (!usuario) {
      throw new RecursoNoExistente("Usuario", usuario.id);
    }

    if (pedido.comprador.id !== usuarioSolicitador.id && usuario.tipo !== TipoUsuario.VENDEDOR) {
      throw new PermisoDenegado(usuario.tipo, "modificar un pedido que no te pertenece");
    }

    // chequear que
    if (usuario.tipo === TipoUsuario.COMPRADOR && estado == EstadoPedido.CONFIRMADO) {
      throw new PermisoDenegado(usuario.tipo, "confirmar un pedido");
    }

    if (usuario.tipo === TipoUsuario.COMPRADOR && estado == EstadoPedido.EN_PREPARACION) {
      throw new PermisoDenegado(usuario.tipo, "preparar un pedido");
    }

    if (usuario.tipo === TipoUsuario.COMPRADOR && estado == EstadoPedido.ENVIADO) {
      throw new PermisoDenegado(usuario.tipo, "marcar como enviado un pedido");
    }

    if (usuario.tipo === TipoUsuario.COMPRADOR && estado == EstadoPedido.ENTREGADO) {
      throw new PermisoDenegado(usuario.tipo, "marcar como entregado un pedido");
    }

    if (usuario.tipo === TipoUsuario.VENDEDOR && estado == EstadoPedido.CANCELADO) {
      throw new PermisoDenegado(usuario.tipo, "cancelar un pedido");
    }

    pedido.actualizarEstado(estado, usuario, motivo);

    await this.pedidoRepository.actualizar(pedido);
    await this.notificacionService.notificarSegunEstado(pedido, estado);

    return pedido;
  }

  async eliminar(id) {
    const pedidoEliminado = await this.pedidoRepository.eliminar(id);

    if (!pedidoEliminado) {
      throw new RecursoNoExistente("Pedido", id);
    }

    return pedidoEliminado;
  }
}