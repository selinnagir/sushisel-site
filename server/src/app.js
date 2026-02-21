import express from "express";
import cors from "cors";
import helmet from "helmet";

import reservationRoutes from "./routes/reservation.routes.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

const app = express();

app.use(helmet());
app.use(express.json({ limit: "1mb" }));

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5143",
    credentials: false,
  })
);

app.get("/health", (req, res) => res.json({ ok: true }));

app.use("/api/reservations", reservationRoutes);

app.use(errorMiddleware);

export default app;
