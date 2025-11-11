import express from "express";
import { AuthController } from "../controllers/authController.js";

const pathAuth = "/auth";

export default function authRoutes(getController) {
  const router = express.Router();

  router.post(pathAuth + "/login", async (req, res, next) => {
    try {
      await getController(AuthController).login(req, res);
    } catch (err) {
      next(err);
    }
  });
  router.post(pathAuth + "/register", async (req, res, next) => {
    try {
      await getController(AuthController).registrar(req, res);
    } catch (err) {
      next(err);
    }
  });

  return router;
}
