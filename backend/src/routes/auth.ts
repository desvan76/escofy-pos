import bcrypt from "bcrypt";
import { Router } from "express";
import { signToken } from "../lib/jwt.js";
import { prisma } from "../lib/prisma.js";
import { loginSchema } from "../schemas/auth.js";
import { authenticate } from "../middlewares/auth.js";

export const authRouter = Router();

authRouter.post("/login", async (req, res) => {
  const { username, password } = loginSchema.parse(req.body);

  const user = await prisma.user.findFirst({
    where: { username: { equals: username, mode: "insensitive" } },
  });
  const valid = user ? await bcrypt.compare(password, user.passwordHash) : false;

  // Pesan sama untuk semua kegagalan agar username tidak bisa ditebak
  if (!user || !valid || !user.isActive) {
    return void res.status(401).json({ message: "Invalid username or password" });
  }

  const { id, name, role, isActive } = user;
  res.json({
    token: signToken(id),
    user: { id, name, username: user.username, role, isActive },
  });
});

authRouter.get("/me", authenticate, (req, res) => {
  res.json({ user: req.user });
});