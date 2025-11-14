import mongoose from "mongoose";
import { Moneda } from "../entities/Moneda.js";
import { EstadoPedido } from "../entities/pedido/estadoPedido.js";
import { Pedido } from "../entities/pedido/pedido.js";
import { DireccionEntrega } from "../entities/pedido/direccionEntrega.js";
import { CambioEstadoPedido } from "../entities/pedido/cambioEstadoPedido.js";
import { ItemPedido } from "../entities/pedido/itemPedido.js";

export const itemPedidoSchema = new mongoose.Schema(
  {
    producto: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Producto",
      required: true,
    },
    cantidad: {
      type: Number,
      default: 0,
    },
    precioUnitario: {
      type: Number,
      default: 0,
    },
  },
  {
    _id: false, // no lo necesitamos ya que es un subdocumento
  }
);

itemPedidoSchema.loadClass(ItemPedido);

export const direccionEntregaSchema = new mongoose.Schema(
  {
    calle: {
      type: String,
      required: true,
    },
    altura: {
      type: String,
      required: true,
    },
    piso: {
      type: String,
      required: false,
    },
    departamento: {
      type: String,
      required: false,
    },
    codigoPostal: {
      type: String,
      required: true,
    },
    ciudad: {
      type: String,
      required: true,
    },
    provincia: {
      type: String,
      required: true,
    },
    pais: {
      type: String,
      required: true,
    },
    lat: {
      type: String,
      required: false,
    },
    lon: {
      type: String,
      required: false,
    },
  },
  {
    _id: false,
  }
);

direccionEntregaSchema.loadClass(DireccionEntrega);

export const cambioEstadoPedidoSchema = new mongoose.Schema(
  {
    fecha: {
      type: Date,
      required: true,
    },
    estadoPedido: {
      type: String,
      required: true,
      enum: Object.values(EstadoPedido),
    },
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true,
    },
    motivo: {
      type: String,
      required: true,
    },
  },
  {
    _id: false,
  }
);

cambioEstadoPedidoSchema.loadClass(CambioEstadoPedido);

export const pedidoSchema = new mongoose.Schema({
  comprador: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario",
    required: true,
  },
  items: {
    type: [itemPedidoSchema],
    default: [],
  },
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
  historialEstados: {
    type: [cambioEstadoPedidoSchema],
    default: [],
  },
});

pedidoSchema.statics.findByEstado = function (estado) {
  return this.find({ estado });
};

pedidoSchema.statics.findByComprador = function (compradorId) {
  return this.find({ comprador: compradorId });
};

pedidoSchema.pre(/^find/, function (next) {
  this.populate("comprador", "");
  this.populate("historialEstados.usuario", "");
  this.populate("items.producto", "");
  next();
});

// PedidoSchema.js (Agrega este método después de findByComprador)

pedidoSchema.statics.findByVendedor = function (vendedorId) {
  return this.aggregate([
    { $unwind: "$items" }, 
    
    {
      $lookup: {
        from: "productos", // Nombre de la colección de productos (generalmente plural)
        localField: "items.producto",
        foreignField: "_id",
        as: "productoDetalle",
      },
    },
    
    { $unwind: "$productoDetalle" }, 
    
    {
      $match: {
        "productoDetalle.vendedor": new mongoose.Types.ObjectId(vendedorId),
      },
    },
    
    {
      $group: {
        _id: "$_id", 
        comprador: { $first: "$comprador" },
        total: { $first: "$total" },
        moneda: { $first: "$moneda" },
        estado: { $first: "$estado" },
        fechaDeCreacion: { $first: "$fechaDeCreacion" },
        historialEstados: { $first: "$historialEstados" },
        // (Opcional) Recolectar solo los items de este vendedor
        items: { $push: "$items" } 
      },
    },
    
    {
      $lookup: {
        from: "usuarios", 
        localField: "comprador",
        foreignField: "_id",
        as: "comprador"
      }
    },
    { $unwind: "$comprador" }
  ]);
};

pedidoSchema.loadClass(Pedido);

export const PedidoModel = mongoose.model("Pedido", pedidoSchema);
