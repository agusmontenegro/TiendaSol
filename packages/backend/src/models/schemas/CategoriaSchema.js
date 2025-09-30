import mongoose from "mongoose";
import { Categoria } from "../entities/producto/categoria.js";

export const CategoriaSchema = new mongoose.Schema({
    nombre: { type: String, required: true }
})

CategoriaSchema.loadClass(Categoria)

export const CategoriaModel = mongoose.model('Categoria', CategoriaSchema);
