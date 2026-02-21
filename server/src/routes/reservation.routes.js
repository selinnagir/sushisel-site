import { Router } from "express";
import { createReservation } from "../controllers/reservation.controller.js";
import { reservationLimiter } from "../middlewares/rateLimit.middleware.js";
import { validateBody } from "../middlewares/validate.middleware.js";
import { reservationSchema } from "../utils/reservation.schema.js";

const router = Router();

router.post("/", reservationLimiter, validateBody(reservationSchema), createReservation);

export default router;
