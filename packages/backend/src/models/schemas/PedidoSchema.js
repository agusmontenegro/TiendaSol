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
    _id: false,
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

pedidoSchema.statics.findByVendedor = async function (vendedorId) {
  const ProductoModel = mongoose.model('Producto'); 
  
  const productosDelVendedor = await ProductoModel.find({ vendedor: vendedorId }).select('_id').lean();
  const productoIds = productosDelVendedor.map(p => p._id);
  
  if (productoIds.length === 0) {
    return [];
  }
  
  const pedidos = await this.find({
    'items.producto': { $in: productoIds }
  });
  
  return pedidos;
};

pedidoSchema.pre(/^find/, function (next) {
  this.populate("comprador", "nombre apellido email");
  this.populate("historialEstados.usuario", "nombre apellido");
  this.populate("items.producto", "");
  next();
});

pedidoSchema.loadClass(Pedido);

export const PedidoModel = mongoose.model("Pedido", pedidoSchema);