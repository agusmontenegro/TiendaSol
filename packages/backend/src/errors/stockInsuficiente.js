import { AppError } from "./AppError.js";

export class StockInsuficiente extends AppError {
  constructor() {
    super("Uno o más productos no tienen stock suficiente", 409);
  }
}
