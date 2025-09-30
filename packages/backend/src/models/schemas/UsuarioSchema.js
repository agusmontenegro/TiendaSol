import mongoose from 'mongoose';
import { TipoUsuario } from '../entities/usuario/tipoUsuario.js';
import { FormatoInvalido } from '../../errors/formatoInvalido.js';
import { Usuario } from '../entities/usuario/usuario.js';
import { esTipoUsuarioValido } from '../../utils/helpers.js';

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
            message: props => FormatoInvalido(props.value)
        }
    },
    telefono: {
        type: String,
        required: false,
    },
    tipo: {
        type: String,
        required: true,
        set: v => v.toLowerCase(),
        validate: {
            validator: v => Object.values(TipoUsuario).includes(v),
            message: props => FormatoInvalido(props.value)
        }
    },
    fechaAlta: {
        type: Date,
        default: Date.now(),
    },
});

usuarioSchema.statics.findByRol = function (rol) {
    if (!esTipoUsuarioValido(rol))
        throw new Error(`In findByRol: Rol '${rol}' invalido`);

    return this.find({ tipo: rol })
}

usuarioSchema.loadClass(Usuario)

export const UsuarioModel = mongoose.model('Usuario', usuarioSchema);