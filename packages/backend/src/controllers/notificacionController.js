import { FormatoInvalido } from "../errors/formatoInvalido.js";

export class NotificacionController {

  constructor(notificacionService) {
    this.notificacionService = notificacionService
  }

  async marcarComoLeida(req, res) {
    const { notificacionId } = req.params;

    if (isNaN(Number(notificacionId))) {
      throw new FormatoInvalido(notificacionId)
    }

    const result = await this.notificacionService.marcarComoLeida(notificacionId);
    res.status(200).json(result);
  }

}