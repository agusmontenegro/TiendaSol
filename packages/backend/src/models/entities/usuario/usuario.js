import { CampoRequerido } from "../../../errors/campoRequerido.js";
import { FormatoInvalido } from "../../../errors/formatoInvalido.js";
import { esTipoUsuarioValido } from "../../../utils/helpers.js";
import { TipoUsuario } from "./tipoUsuario.js";

export class Usuario {
  constructor(usuarioData) {
    if (!usuarioData.nombre) {
      throw new CampoRequerido("Nombre");
    }

    if (!usuarioData.tipo) {
      throw new CampoRequerido("Tipo");
    }

    if (!esTipoUsuarioValido(usuarioData.tipo.toLowerCase())) {
      throw new FormatoInvalido(usuarioData.tipo);
    }

    this.nombre = usuarioData.nombre;
    this.email = usuarioData.email || null;
    this.telefono = usuarioData.telefono || null;
    this.tipo = usuarioData.tipo;
    this.fechaAlta = usuarioData.fechaAlta || new Date();
    if (usuarioData.password) {
      this.setPassword(usuarioData.password);
    } else if (!usuarioData._id) {
      // Si es un nuevo usuario y no tiene ID
      throw new CampoRequerido("Contraseña");
    }
  }

  setPassword(password) {
    if (!password || password.length < 8)
      throw new FormatoInvalido(
        "La contraseña debe tener al menos 8 caracteres"
      );

    this.password = password;
  }

  async validarPassword(password) {
    return await bcrypt.compare(password, this.password);
  }

  esComprador() {
    return this.tipo === TipoUsuario.COMPRADOR;
  }

  getNombre() {
    return this.nombre;
  }

  getEmail() {
    return this.email;
  }

  getTelefono() {
    return this.telefono;
  }

  getTipo() {
    return this.tipo;
  }

  getFechaAlta() {
    return this.fechaAlta;
  }

  setEmail(valor) {
    this.email = valor || null;
  }

  setTelefono(valor) {
    this.telefono = valor || null;
  }

  setTipo(valor) {
    if (!valor) throw new CampoRequerido("Tipo");
    if (!esTipoUsuarioValido(valor.toLowerCase())) {
      throw new FormatoInvalido(valor);
    }
    this.tipo = valor;
  }

  setFechaAlta(valor) {
    this.fechaAlta = valor || new Date();
  }
}
