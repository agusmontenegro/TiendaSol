import mongoose from "mongoose";
import { Moneda } from "../entities/Moneda.js";
import { Producto } from "../entities/producto/producto.js";

export const productoSchema = new mongoose.Schema({
  vendedor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario",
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
  categorias: {
    type: [mongoose.Schema.Types.ObjectId],
    ref: "Categoria",
    default: [],
  },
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
  fotos: {
    type: [String], // imagino que lo guardamos como un Base64 string -_-
    default: [],
  },
  activo: {
    type: Boolean,
    required: true,
  },
});

productoSchema.statics.findByText = function (texto) {
  return this.find({
    $or: [{ titulo: { $regex: texto } }, { descripcion: { $regex: texto } }],
  });
};
productoSchema.statics.findActivos = function () {
  return this.find({ activo: true });
};
productoSchema.statics.findPrecioMin = function (min) {
  return this.find({ precio: { $gte: min } });
};
productoSchema.statics.findPrecioMax = function (max) {
  return this.find({ precio: { $lte: max } });
};
productoSchema.statics.findRangoPrecio = function (min, max) {
  return this.findPrecioMax(max).findPrecioMin(min);
};
productoSchema.statics.findConStock = function () {
  return this.find().gt("stock", 0);
};
productoSchema.statics.findByCategories = function (categoriesIds) {
  return this.find({ categorias: { $in: categoriesIds } });
};
productoSchema.statics.findByVendedor = function (usuarioId) {
  return this.find({ vendedor: usuarioId });
};

productoSchema.pre(/^find/, function (next) {
  this.populate("vendedor", "");
  this.populate("categorias", "");
  next();
});

productoSchema.methods.toJSON = function () {
  return this.toObject();
};

productoSchema.loadClass(Producto);

export const ProductoModel = mongoose.model("Producto", productoSchema);
