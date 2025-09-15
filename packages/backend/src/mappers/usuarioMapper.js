import { Usuario } from "../models/entities/usuario/usuario.js";

export class UsuarioMapper {
    mapToUsuario(dataObject) {
        if (!dataObject) return null;

        const usuarioData = {
            nombre: dataObject.nombre,
            email: dataObject.email,
            telefono: dataObject.telefono,
            tipo: dataObject.tipo,
            fechaAlta: dataObject.fechaAlta,
        };
        const usuario = new Usuario(usuarioData);
        usuario.id = dataObject._id ? dataObject._id.toString() : null; // _id no es un string (es un ObjectId) por eso el .toString -_-
        return usuario;
    }
    mapToUsuarios(dataObjects) {
        if (!dataObjects || !Array.isArray(dataObjects)) return [];
        return dataObjects.map(this.mapToUsuario.bind(this));
    }
}