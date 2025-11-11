import { AppError } from "./AppError.js";

export class CampoInconsistente extends AppError {
  constructor(campo, motivo) {
    super(
      `El campo ${campo} es considerado inconsistente porque ${motivo}`,
      400
    );
  }
}
