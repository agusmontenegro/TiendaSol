import { Usuario } from "../models/entities/usuario/usuario.js";

export class UsuarioMapper {

    mapToUsuario(dataObject) {
        const usuarioData = {
            nombre: dataObject.nombre,
            //email: dataObject.email,
            telefono: dataObject.telefono,
            tipo: dataObject.tipo,
            fechaAlta: dataObject.fechaAlta,
        };

        const usuario = new Usuario(usuarioData);
        usuario.id = dataObject.id;
        return usuario;
    }

    mapToUsuarios(dataObjects) {
        return dataObjects.map(this.mapToUsuario);
    }
}