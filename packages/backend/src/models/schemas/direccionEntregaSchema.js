import mongoose from "mongoose";
import { DireccionEntrega } from "../entities/pedido/direccionEntrega.js";

export const direccionEntregaSchema = new mongoose.Schema({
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
    }
});

direccionEntregaSchema.loadClass(DireccionEntrega)

export const DireccionEntregaModel = mongoose.model("DireccionEntrega", direccionEntregaSchema);