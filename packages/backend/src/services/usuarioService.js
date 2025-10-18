import { RecursoNoExistente } from "../errors/recursoNoExistente.js";
import { Usuario } from "../models/entities/usuario/usuario.js";


export class UsuarioService {

  constructor(usuarioRepository, pedidoService) {
    this.usuarioRepository = usuarioRepository;
    this.pedidoService = pedidoService;
  }

  async buscarTodos(page, limit, filtros) {
    const numeroPagina = Math.max(Number(page), 1);
    const elementosXPagina = Math.min(Math.max(Number(limit), 1), 100);

    const usuarios = await this.usuarioRepository.buscarPorPagina(
      numeroPagina,
      elementosXPagina,
      filtros
    );

    const total = await this.usuarioRepository.contarTodos();
    const totalPaginas = Math.ceil(total / elementosXPagina);

    return {
      pagina: numeroPagina,
      perPage: elementosXPagina,
      total: total,
      totalPaginas: totalPaginas,
      data: usuarios,
    };
  }

  async actualizar(id, data) {
    const usuario = await this.usuarioRepository.buscarPorId(id);

    if (!usuario)
      throw new RecursoNoExistente("Usuario", id);

    if (data.nombre !== undefined)
      usuario.nombre = data.nombre;

    if (data.email !== undefined)
      usuario.email = data.email;

    if (data.telefono !== undefined)
      usuario.telefono = data.telefono;

    if (data.tipo !== undefined)
      usuario.tipo = data.tipo;

    const usuarioActualizado = await this.usuarioRepository.actualizar(usuario);

    if (!usuarioActualizado)
      throw new RecursoNoExistente("Usuario", id);

    return usuarioActualizado;
  }

  async buscarPorId(id) {
    const usuario = await this.usuarioRepository.buscarPorId(id);

    if (!usuario)
      throw new RecursoNoExistente("Usuario", id);

    return usuario;
  }

  async crear(nuevoUsuarioJSON) {
    const nuevoUsuario = new Usuario({
      nombre: nuevoUsuarioJSON.nombre,
      email: nuevoUsuarioJSON.email,
      telefono: nuevoUsuarioJSON.telefono,
      tipo: nuevoUsuarioJSON.tipo,
    });

    const usuarioGuardado = await this.usuarioRepository.crear(nuevoUsuario);
    return usuarioGuardado;
  }

  async eliminar(id) {
    const usuarioEliminado = await this.usuarioRepository.eliminar(id);

    if (!usuarioEliminado) {
      throw new RecursoNoExistente("Usuario", id);
    }

    return usuarioEliminado;
  }

  async obtenerHistorialPedidos(id){
    const usuario = await this.usuarioRepository.buscarPorId(id);
    // tengo que traer del pedidos service todos los pedidos que tengan
    // a este usuario como comprador.
    return await this.pedidoService.buscarPorUsuario(usuario);
  }
}
