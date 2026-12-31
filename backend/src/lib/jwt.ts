import jwt from "jsonwebtoken";

function getSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET must be set in .env and contain at least 32 characters");
  }
  return secret;
}

export function signToken(userId: number) {
  return jwt.sign({}, getSecret(), { subject: String(userId), expiresIn: "8h" });
}

export function verifyToken(token: string): number {
  const payload = jwt.verify(token, getSecret(), { algorithms: ["HS256"] });
  if (typeof payload === "string" || !payload.sub) throw new Error("Invalid token");
  return Number(payload.sub);
}