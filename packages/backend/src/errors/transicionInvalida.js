import { AppError } from "./AppError.js";

export class TransicionInvalida extends AppError {
  constructor(estado, nuevoEstado) {
    super(
      `Transición inválida: no se puede pasar de ${estado} a ${nuevoEstado}`,
      400
    );
  }
}
