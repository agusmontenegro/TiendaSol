import { AppError } from "../errors/AppError.js";

export const errorHandler = (error, req, res, next) => {
  error.statusCode = error.statusCode || 500;
  error.status = error.status || "error";

  if (error instanceof AppError)
    return res.status(error.statusCode).json({
      success: false,
      status: error.status,
      message: error.message,
    });

  console.error(error);
  return res.status(500).json({
    message: "Algo fallo en el servidor.",
  });
};
