import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { TipoUsuario } from "../entities/usuario/tipoUsuario.js";
import { FormatoInvalido } from "../../errors/formatoInvalido.js";
import { Usuario } from "../entities/usuario/usuario.js";
import { esTipoUsuarioValido } from "../../utils/helpers.js";
import { CampoInconsistente } from "../../errors/campoInconsistente.js";

export const usuarioSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: false,
    validate: {
      validator: function (v) {
        return /^.+@.+\..+$/.test(v);
      },
      message: (props) => FormatoInvalido(props.value),
    },
  },
  password: {
    type: String,
    required: true,
    select: false, // para que no se devuelva por defecto en las consultas
  },
  passwordResetToken: String,
  passwordResetExpires: Date,
  activo: {
    type: Boolean,
    default: true,
  },
  ultimaConexion: Date,
  telefono: {
    type: String,
    required: false,
  },
  tipo: {
    type: String,
    required: true,
    set: (v) => v.toLowerCase(),
    validate: {
      validator: (v) => Object.values(TipoUsuario).includes(v),
      message: (props) => FormatoInvalido(props.value),
    },
  },
  fechaAlta: {
    type: Date,
    default: Date.now(),
  },
});

usuarioSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  if (this.password.length < 8)
    throw new CampoInconsistente(
      "La contraseña debe tener al menos 8 caracteres"
    );

  // salteamos la contrasenia con unas verduras y queda zarpado
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

usuarioSchema.methods.compararPassword = async function (passwordCandidato) {
  return await bcrypt.compare(passwordCandidato, this.password);
};

usuarioSchema.statics.findByRol = function (rol) {
  if (!esTipoUsuarioValido(rol))
    throw new FormatoInvalido(`En findByRol: Rol '${rol}' invalido`);
  return this.find({ tipo: rol });
};
usuarioSchema.statics.findByEmail = function (email) {
  return this.find({ email: email });
};

usuarioSchema.loadClass(Usuario);

export const UsuarioModel = mongoose.model("Usuario", usuarioSchema);
