import { AppError } from "./AppError.js";

export class CampoRequerido extends AppError {
  constructor(campo) {
    super(`Se requiere el campo: ${campo}`, 400);
  }
}
