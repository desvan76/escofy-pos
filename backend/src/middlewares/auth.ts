import type { RequestHandler } from "express";
import type { Role } from "../generated/prisma/client.js";
import { verifyToken } from "../lib/jwt.js";
import { prisma } from "../lib/prisma.js";
import { publicUser } from "../lib/user-select.js";

export const authenticate: RequestHandler = async (req, res, next) => {
  const [scheme, token] = req.headers.authorization?.split(" ") ?? [];
  const unauthorized = () => res.status(401).json({ message: "Please log in first" });

  if (scheme !== "Bearer" || !token) return void unauthorized();

  let userId: number;
  try {
    userId = verifyToken(token);
  } catch {
    return void unauthorized();
  }

  // Dicek ke database supaya akun nonaktif langsung tertolak
  const user = await prisma.user.findUnique({ where: { id: userId }, select: publicUser });
  if (!user?.isActive) return void unauthorized();

  req.user = user;
  next();
};

export const requireRole =
  (...roles: Role[]): RequestHandler =>
  (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return void res.status(403).json({ message: "You do not have permission to access this resource" });
    }
    next();
  };