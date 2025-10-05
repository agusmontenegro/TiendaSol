import mongoose from "mongoose";
import { CambioEstadoPedido } from "../entities/pedido/cambioEstadoPedido.js";
import { usuarioSchema } from "./usuarioSchema.js";
import { EstadoPedido } from "../entities/pedido/estadoPedido.js";

export const cambioEstadoPedidoSchema = new mongoose.Schema({
    fecha: {
        type: Date,
        required: true,
    },
    estadoPedido: {
        type: String,
        required: true,
        enum: Object.values(EstadoPedido)
    },
    usuario: {
        type: usuarioSchema,
        required: true,
    },
    motivo: {
        type: String,
        required: true,
    },
})

cambioEstadoPedidoSchema.loadClass(CambioEstadoPedido)

export const CambioEstadoPedidoModel = mongoose.model('CambioEstadoPedido', cambioEstadoPedidoSchema);