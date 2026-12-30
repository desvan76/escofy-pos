import "dotenv/config";
import bcrypt from "bcrypt";
import { z } from "zod";
import { prisma } from "../src/lib/prisma.js";

const env = z
  .object({
    ADMIN_NAME: z.string().min(1),
    ADMIN_USERNAME: z.string().min(3),
    ADMIN_PASSWORD: z.string().min(8),
  })
  .parse(process.env);

async function main() {
  const passwordHash = await bcrypt.hash(env.ADMIN_PASSWORD, 10);

  // upsert: seeder aman dijalankan berulang kali
  const admin = await prisma.user.upsert({
    where: { username: env.ADMIN_USERNAME },
    update: {},
    create: {
      name: env.ADMIN_NAME,
      username: env.ADMIN_USERNAME,
      passwordHash,
      role: "ADMIN",
    },
  });

  console.log(`Admin siap: ${admin.username} (${admin.role})`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
