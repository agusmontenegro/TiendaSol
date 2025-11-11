import { AppError } from "./AppError.js";

export class RecursoNoExistente extends AppError {
  constructor(recurso, id) {
    super("El recurso " + recurso + " con id: " + id + " no existe.", 404);
  }
}
