import mongoose from "mongoose";
import { ItemPedido } from "../entities/pedido/itemPedido.js";
import { productoSchema } from "./productoSchema.js";

export const itemPedidoSchema = new mongoose.Schema({
  producto: {
    type: productoSchema,
    required: true,
  },
  cantidad: {
    type: Number,
    default: 0,
  },
  precioUnitario: {
    type: Number,
    default: 0,
  }
});

itemPedidoSchema.loadClass(ItemPedido)

export const ItemPedidoModel = mongoose.model("ItemPedido", itemPedidoSchema);