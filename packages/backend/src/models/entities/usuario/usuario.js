import { CampoRequerido } from "../../../errors/campoRequerido.js";
import { FormatoInvalido } from "../../../errors/formatoInvalido.js";
import { esTipoUsuarioValido } from "../../../utils/helpers.js";
import { TipoUsuario } from "./tipoUsuario.js";

export class Usuario {
    constructor(usuarioData) {
        if (!usuarioData.nombre) {
            throw new CampoRequerido("nombre")
        }

        if (!usuarioData.tipo) {
            throw new CampoRequerido("tipo");
        }

        if (!esTipoUsuarioValido(usuarioData.tipo.toLowerCase())) {
            throw new FormatoInvalido(usuarioData.tipo);
        }

        this.nombre = usuarioData.nombre
        this.email = usuarioData.email || null;
        this.telefono = usuarioData.telefono || null
        this.tipo = usuarioData.tipo
        this.fechaAlta = usuarioData.fechaAlta || new Date()
    }

    esComprador() {
        return this.tipo === TipoUsuario.COMPRADOR;
    }
}