import { UsuarioModel } from "../schemas/UsuarioSchema.js";

export class UsuarioRepository {
    async buscarPorId(id) {
        const documento = await UsuarioModel.findById(id);
        return documento;
    }

    async buscarTodos(filtros) {
        const { nombre, tipo } = filtros;
        const query = {}
        if (nombre) query.nombre = nombre
        if (tipo) query.tipo = tipo

        const usuarios = await UsuarioModel.find(query)
        return usuarios;
    }

    async buscarPorPagina(page, limit, filtros) {
        const { nombre, tipo } = filtros;
        const query = {}
        if (nombre) query.nombre = nombre
        if (tipo) query.tipo = tipo

        const skip = (page - 1) * limit
        const usuarios = await UsuarioModel.find(query).limit(limit).skip(skip)
        return usuarios
    }

    async contarTodos() {
        const cantidadUsuarios = await UsuarioModel.estimatedDocumentCount()
        return cantidadUsuarios;
    }

    async crear(usuario) {
        const nuevoDocumento = await UsuarioModel.create(usuario);
        return nuevoDocumento;
    }

    async eliminar(id) {
        const usuarioEliminado = await UsuarioModel.findByIdAndDelete(id)
        return usuarioEliminado;
    }
}