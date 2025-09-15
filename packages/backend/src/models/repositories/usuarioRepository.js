import { UsuarioModel } from "../schemas/UsuarioSchema.js";
import { RecursoNoExistente } from "../../errors/recursoNoExistente.js";

export class UsuarioRepository {
    constructor(usuarioMapper) {
        this.usuarioMapper = usuarioMapper;
    }

    async buscarPorId(id) {
        const documento = await UsuarioModel.findById(id).lean();
        if (!documento)
            return new RecursoNoExistente("usuario", id)
        return this.usuarioMapper.mapToUsuario(documento);
    }

    async buscarTodos(filtros) {
        const { nombre, tipo } = filtros;
        const query = {}
        if (nombre) query.nombre = nombre
        if (tipo) query.tipo = tipo

        const usuarios = await UsuarioModel.find(query)
        let usuariosADevolver = this.usuarioMapper.mapToUsuarios(usuarios);

        return usuariosADevolver;
    }

    async buscarPorPagina(page, limit, filtros) {
        const { nombre, tipo } = filtros;
        const query = {}
        if (nombre) query.nombre = nombre
        if (tipo) query.tipo = tipo

        const skip = (page - 1) * limit
        const usuarios = await UsuarioModel.find(query).limit(limit).skip(skip)
        return this.usuarioMapper.mapToUsuarios(usuarios)
    }

    async contarTodos() {
        const cantidadUsuarios = await UsuarioModel.estimatedDocumentCount()
        return cantidadUsuarios;
    }

    async crear(usuario) {
        const nuevoDocumento = await UsuarioModel.create(usuario);
        return this.usuarioMapper.mapToUsuario(nuevoDocumento);
    }

    async eliminar(id) {
        const usuarioEliminado = await UsuarioModel.findByIdAndDelete(id)
        if (!usuarioEliminado)
            return new RecursoNoExistente("usuario", id)

        return this.usuarioMapper.mapToUsuario(usuarioEliminado);;
    }
}