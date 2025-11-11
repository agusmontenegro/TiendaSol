import { AppError } from "./AppError.js";

export class FormatoInvalido extends AppError {
  constructor(parametro) {
    super(`Parámetro con formato incorrecto: ${parametro}`, 400);
  }
}
