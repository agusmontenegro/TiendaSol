import mongoose from "mongoose";
import { Moneda } from "../entities/Moneda.js";
import { Producto } from "../entities/producto/producto.js";
import { usuarioSchema } from "./usuarioSchema.js";

export const productoSchema = new mongoose.Schema({
  vendedor: {
    type: usuarioSchema,
    required: true,
  },
  titulo: {
    type: String,
    required: true,
  },
  descripcion: {
    type: String,
    required: false,
  },
  categorias: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Categoria",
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

productoSchema.statics.findActivos = function () {
  return this.find({ activo: true })
}
productoSchema.statics.findConStock = function () {
  return this.find().gt("stock", 0)
}
productoSchema.statics.findByCategory = function (categoryId) {
  return this.find({ "categorias._id": categoryId })
}
productoSchema.statics.findByVendedor = function (usuarioId) {
  return this.find({ "vendedor._id": usuarioId })
}

productoSchema.pre(/^find/, function (next) {
  this.populate('categorias', '');
  next();
});

productoSchema.methods.toJSON = function () {
  return this.toObject()
}

productoSchema.loadClass(Producto)

export const ProductoModel = mongoose.model("Producto", productoSchema);
