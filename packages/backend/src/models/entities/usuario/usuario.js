import { Email } from "./email.js"
import { TipoUsuario } from "./tipoUsuario.js";

export class Usuario {
    constructor(usuarioData) {
        if (!usuarioData.nombre) {
            throw new Error("El campo Nombre es obligatorio")
        }

        if (!usuarioData.tipo) {
            throw new Error("El campo Tipo es obligatorio");
        }

        if (!Object.values(TipoUsuario).includes(usuarioData.tipo)) {
            throw new Error(`El tipo de usuario es inválido: ${usuarioData.tipo}`);
        }

        this.nombre = usuarioData.nombre
        this.email = usuarioData.email ? new Email(usuarioData.email) : null;
        this.telefono = usuarioData.telefono
        this.tipo = usuarioData.tipo
        this.fechaAlta = usuarioData.fechaAlta || new Date()
    }
}