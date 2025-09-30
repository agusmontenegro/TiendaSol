import { HealthController } from "../controllers/healthController.js";
import express from "express";

const pathHealth = "/health";

export default function healthRoutes(getController) {
    const router = express.Router();

    router.get(pathHealth, async (req, res, next) => {
        try {
            await getController(HealthController).health(req, res);
        } catch (err) {
            next(err)
        }
    });

    return router;
}