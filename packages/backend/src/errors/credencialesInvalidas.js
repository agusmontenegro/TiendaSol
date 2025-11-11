import { AppError } from "./AppError.js";

export class CredencialesInvalidas extends AppError {
  constructor() {
    super("Credenciales incorrectas", 401);
  }
}
