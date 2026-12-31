import cors from "cors";
import express from "express";
import { prisma } from "./lib/prisma.js";
import { errorHandler } from "./middlewares/error.js";
import { authRouter } from "./routes/auth.js";
import { usersRouter } from "./routes/users.js";

export const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", async (_req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  res.json({ status: "ok", database: "connected" });
});

app.use("/api/auth", authRouter);
app.use("/api/users", usersRouter);

app.use((_req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use(errorHandler);