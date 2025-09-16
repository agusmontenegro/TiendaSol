import mongoose from "mongoose";

const notificacionSchema = new mongoose.Schema({
  usuarioDestino: {
    type: String,
    required: true,
  },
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

export const NotificacionModel = mongoose.model(
  "Notificacion",
  notificacionSchema,
);
