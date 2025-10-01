import mongoose from "mongoose";
import { Categoria } from "../entities/producto/categoria.js";

export const categoriaSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
    }
})

categoriaSchema.loadClass(Categoria)

export const CategoriaModel = mongoose.model('Categoria', categoriaSchema);