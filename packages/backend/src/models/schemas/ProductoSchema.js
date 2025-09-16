import mongoose from "mongoose";
import { Moneda } from "../entities/Moneda.js";
import { DireccionEntrega } from "../entities/pedido/direccionEntrega.js";
import { EstadoPedido } from "../entities/pedido/estadoPedido.js";
import { ItemPedido } from "../entities/pedido/itemPedido.js";
import { Usuario } from "../entities/usuario/usuario.js";
import { Categoria } from "../entities/producto/categoria.js";

const productoSchema = new mongoose.Schema({
  vendedor: {
    type: Usuario,
    required: true,
  },
  titulo: {
    type: String,
    required: true,
  },
  descripcion: {
    type: String,
    required: true,
  },
  categorias: [
    {
      type: Categoria,
      default: [],
    },
  ],
  precio: {
    type: Number,
    required: true,
  },
  moneda: {
    type: String,
    required: true,
    enum: Object.values(Moneda),
  },
  stock: {
    type: Number,
    required: true,
  },
  fotos: [
    {
      type: String, // imagino que lo guardamos como un Base64 string -_-
      default: [],
    },
  ],
  activo: {
    type: Boolean,
    required: true,
  },
});

export const ProductoModel = mongoose.model("Producto", productoSchema);
