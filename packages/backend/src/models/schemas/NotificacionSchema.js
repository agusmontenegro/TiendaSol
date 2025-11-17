import mongoose from "mongoose";
import { Notificacion } from "../entities/notificacion/notificacion.js";

export const notificacionSchema = new mongoose.Schema({
  usuarioDestino: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario",
    required: true,
  },
  mensaje: {
    type: String,
    required: false,
  },
  leida: {
    type: Boolean,
    default: false,
  },
  fechaAlta: {
    type: Date,
    default: Date.now,
  },
});

notificacionSchema.statics.findByUsuarioDestino = function (usuarioId) {
  return this.find({ usuarioDestino: usuarioId });
};

notificacionSchema.statics.findLeidas = function () {
  return this.find({ leida: true });
};

notificacionSchema.pre(/^find/, function (next) {
  this.populate("usuarioDestino", "");
  next();
});

notificacionSchema.loadClass(Notificacion);

export const NotificacionModel = mongoose.model(
  "Notificacion",
  notificacionSchema
);
