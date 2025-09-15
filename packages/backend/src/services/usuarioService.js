import { RecursoNoExistente } from "../errors/recursoNoExistente.js";
import { Usuario } from "../models/entities/usuario/usuario.js";

export class UsuarioService {

  constructor(usuarioRepository) {
    this.usuarioRepository = usuarioRepository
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

  // async obtenerPorUsuario(usuarioId, page, limit, leidas) {
  //   if (!usuarioId) {
  //     throw new Error("Debe ingresar el ID de usuario")
  //   }

  //   if (isNaN(Number(usuarioId))) {
  //     throw new Error("El ID del usuario debe ser un numérico")
  //   }

  //   const filtros = {};

  //   if (typeof leidas !== "undefined") {
  //     filtros.leidas = leidas === "true";
  //     filtros.usuarioId = usuarioId;
  //   }

  //   const numeroPagina = Math.max(Number(page), 1)
  //   const elementosXPagina = Math.min(Math.max(Number(limit), 1), 100)

  //   const notificaciones = await this.notificacionRepository.buscarPorPagina(page, limit, filtros);

  //   const total = await this.notificacionRepository.contarTodos();
  //   const totalPaginas = Math.ceil(total / elementosXPagina)

  //   return {
  //     pagina: numeroPagina,
  //     perPage: elementosXPagina,
  //     total: total,
  //     totalPaginas: totalPaginas,
  //     data: notificaciones
  //   }
  // }

  async buscarPorId(id) {
    const usuario = await this.usuarioRepository.buscarPorId(id);

    if (!usuario) {
      throw new RecursoNoExistente("Usuario", id);
    }

    return usuario;
  }

  async crear(nuevoUsuarioJSON) {
    const nuevoUsuario = new Usuario({
      nombre: nuevoUsuarioJSON.nombre,
      email: nuevoUsuarioJSON.email,
      telefono: nuevoUsuarioJSON.telefono,
      tipo: nuevoUsuarioJSON.tipo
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

}