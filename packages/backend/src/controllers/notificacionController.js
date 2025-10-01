import { FormatoInvalido } from "../errors/formatoInvalido.js";
import { isValidObjectId } from "mongoose";

export class NotificacionController {
  constructor(notificacionService) {
    this.notificacionService = notificacionService;
  }

  async marcarComoLeida(req, res) {
    const { notificacionId } = req.params;

    if (!isValidObjectId(notificacionId))
      throw new FormatoInvalido(notificacionId)

    const notificacion = await this.notificacionService.marcarComoLeida(notificacionId);
    res.status(200).json(notificacion);
  }
}