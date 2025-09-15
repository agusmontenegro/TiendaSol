import mongoose from 'mongoose';
import { TipoUsuario } from '../entities/usuario/tipoUsuario.js';
import { FormatoInvalido } from '../../errors/formatoInvalido.js';

const usuarioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: false,
        validate: {
            validator: function (v) {
                return /^.+@.+\..+$/.test(v); // Or use your own regex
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
        enum: Object.values(TipoUsuario), // Valida que el valor esté en el enumerado
    },
    fechaAlta: {
        type: Date,
        default: Date.now,
    },
});

export const UsuarioModel = mongoose.model('Usuario', usuarioSchema);