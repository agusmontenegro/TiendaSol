import mongoose from "mongoose";
import { Moneda } from "../entities/Moneda.js";
import { DireccionEntrega } from "../entities/pedido/direccionEntrega.js";
import { EstadoPedido } from "../entities/pedido/estadoPedido.js";
import { itemPedidoSchema } from "./itemPedidoSchema.js";
import { Pedido } from "../entities/pedido/pedido.js";
import { usuarioSchema } from "./usuarioSchema.js";
import { direccionEntregaSchema } from "./direccionEntregaSchema.js";

const pedidoSchema = new mongoose.Schema({
  comprador: {
    type: usuarioSchema,
    required: true,
  },
  items: [
    {
      type: itemPedidoSchema,
      default: [],
    },
  ],
  total: {
    type: Number,
    default: 0,
  },
  moneda: {
    type: String,
    required: true,
    enum: Object.values(Moneda),
  },
  direccionEntrega: {
    type: direccionEntregaSchema,
    required: true,
  },
  estado: {
    type: String,
    default: EstadoPedido.PENDIENTE,
    enum: Object.values(EstadoPedido),
  },
  fechaDeCreacion: {
    type: Date,
    default: Date.now(),
  },
  historialEstados: [
    {
      type: String,
      default: [],
      enum: Object.values(EstadoPedido),
    },
  ],
});

pedidoSchema.statics.findByEstado = function (estado) {
  return this.find({ estado })
}

pedidoSchema.statics.findByComprador = function (compradorId) {
  return this.find({ 'comprador._id': compradorId })
}

pedidoSchema.loadClass(Pedido)

export const PedidoModel = mongoose.model("Pedido", pedidoSchema);
