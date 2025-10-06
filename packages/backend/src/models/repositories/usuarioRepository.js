import { UsuarioModel } from "../schemas/UsuarioSchema.js";

export class UsuarioRepository {

    async buscarPorId(id) {
        const usuario = await UsuarioModel.findById(id);
        return usuario;
    }

    async buscarTodos(filtros) {
        const { nombre, tipo, email } = filtros;
        const query = {}

        if (nombre)
            query.nombre = { $regex: nombre.trim(), $options: 'i' };
        if (tipo)
            query.tipo = { $regex: tipo.trim(), $options: 'i' };
        if (email)
            query.email = { $regex: email.trim(), $options: 'i' };

        const usuarios = await UsuarioModel.find(query)
        return usuarios;
    }

    async buscarPorPagina(page, limit, filtros) {
        const { nombre, tipo, email } = filtros;
        const query = {}

        if (nombre)
            query.nombre = { $regex: nombre.trim(), $options: 'i' };
        if (tipo)
            query.tipo = { $regex: tipo.trim(), $options: 'i' };
        if (email)
            query.email = { $regex: email.trim(), $options: 'i' };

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

    async actualizar(usuario) {
        return await UsuarioModel.findOneAndUpdate(
            { _id: usuario.id },
            usuario,
            {
                new: true,
                runValidators: true,
                upsert: false
            });
    }
}