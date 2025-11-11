import { AppError } from "./AppError.js";

export class PermisoDenegado extends AppError {
  constructor(rol, accion) {
    super(`${rol} no posee permisos para ${accion}`, 403);
  }
}
