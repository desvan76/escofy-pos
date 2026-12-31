import bcrypt from "bcrypt";
import { Router } from "express";
import { prisma } from "../lib/prisma.js";
import { publicUser } from "../lib/user-select.js";
import { authenticate, requireRole } from "../middlewares/auth.js";
import { createCashierSchema, idSchema, updateCashierSchema } from "../schemas/auth.js";

export const usersRouter = Router();

usersRouter.use(authenticate, requireRole("ADMIN"));

usersRouter.get("/", async (_req, res) => {
  const users = await prisma.user.findMany({
    where: { role: "CASHIER" },
    select: publicUser,
    orderBy: { name: "asc" },
  });
  res.json({ users });
});

usersRouter.post("/", async (req, res) => {
  const { password, ...data } = createCashierSchema.parse(req.body);
  const user = await prisma.user.create({
    data: { ...data, passwordHash: await bcrypt.hash(password, 10), role: "CASHIER" },
    select: publicUser,
  });
  res.status(201).json({ user });
});

usersRouter.patch("/:id", async (req, res) => {
  const id = idSchema.parse(req.params.id);
  const { password, ...data } = updateCashierSchema.parse(req.body);

  const user = await prisma.user.update({
    where: { id, role: "CASHIER" },
    data: {
      ...data,
      ...(password && { passwordHash: await bcrypt.hash(password, 10) }),
    },
    select: publicUser,
  });
  res.json({ user });
});