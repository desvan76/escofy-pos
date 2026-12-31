import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { Prisma } from "../generated/prisma/client.js";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    return void res.status(400).json({ message: error.issues[0]?.message ?? "Invalid input" });
  }
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      return void res.status(409).json({ message: "This data is already in use, please use a different one" });
    }
    if (error.code === "P2025") {
      return void res.status(404).json({ message: "Data not found" });
    }
  }
  if (error?.type === "entity.parse.failed") {
    return void res.status(400).json({ message: "Invalid JSON format" });
  }
  console.error(error);
  res.status(500).json({ message: "An internal server error occurred" });
};