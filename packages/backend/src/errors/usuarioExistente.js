import { AppError } from "./AppError.js";

export class UsuarioExistente extends AppError {
  constructor() {
    super("Este email ya esta registrado", 409);
  }
}
