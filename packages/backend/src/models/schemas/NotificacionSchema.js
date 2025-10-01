import mongoose from "mongoose";
import { usuarioSchema } from "./usuarioSchema.js";
import { Notificacion } from "../entities/notificacion/notificacion.js";

export const notificacionSchema = new mongoose.Schema({
  usuarioDestino: usuarioSchema,
  mensaje: {
    type: String,
    required: false,
  },
  leida: {
    type: String,
    default: false,
  },
  fechaAlta: {
    type: Date,
    default: Date.now,
  },
});

notificacionSchema.statics.findByUsuarioDestino = function (usuarioId) {
  return this.find({ 'usuarioDestino._id': usuarioId })
}

notificacionSchema.statics.findLeidas = function () {
  return this.find({ leida: true })
}

notificacionSchema.loadClass(Notificacion)

export const NotificacionModel = mongoose.model("Notificacion", notificacionSchema);
