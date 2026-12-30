import cors from "cors";
import express, { type ErrorRequestHandler } from "express";
import { prisma } from "./lib/prisma.js";

export const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", async (_req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  res.json({ status: "ok", database: "connected" });
});

app.use((_req, res) => {
  res.status(404).json({ message: "Rute tidak ditemukan" });
});

const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: "Terjadi kesalahan pada server" });
};
app.use(errorHandler);
