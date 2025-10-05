import { FormatoInvalido } from "../errors/formatoInvalido.js";
import { CampoRequerido } from "../errors/campoRequerido.js";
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

  async eliminar(req, res) {
    const { notificacionId } = req.params;

    if (!notificacionId)
      throw new CampoRequerido("notificacionId")

    if (!isValidObjectId(notificacionId))
      throw new FormatoInvalido("notificacionId")

    const notificacion = await this.notificacionService.buscarPorId(notificacionId);

    if (!notificacion)
      throw new RecursoNoExistente("Notificacion", notificacionId);

    const notificacionEliminada = await this.notificacionService.eliminar(notificacionId);
    res.status(200).json(notificacionEliminada);
  }
}