import { CampoRequerido } from "../errors/campoRequerido.js";
import { FormatoInvalido } from "../errors/formatoInvalido.js";

export class NotificacionController {
  constructor(notificacionService) {
    this.notificacionService = notificacionService;
  }

  async marcarComoLeida(req, res) {
    const { notificacionId } = req.params;

    if (!notificacionId) 
      throw new CampoRequerido(notificacionId)
  
    if (!isValidObjectId(notificacionId))
      throw new FormatoInvalido(notificacionId);

    const result =
      await this.notificacionService.marcarComoLeida(notificacionId);
    res.status(200).json(result);
  }
}
