
import { json, setAuthCookie } from "./_lib.mjs";
import jwt from "jsonwebtoken";

export default async (req) => {
  if (req.method !== "POST") return json({ error: "method" }, 405);
  const { username, password } = await req.json();
  const USER = process.env.ADMIN_USER || "chiro";
  const PASS = process.env.ADMIN_PASS || "chiro123";
  if (username !== USER || password !== PASS) {
    return json({ error: "invalid_credentials" }, 401);
  }
  const secret = process.env.JWT_SECRET || "dev-secret-change-this";
  const token = jwt.sign({ role: "admin", sub: username }, secret, { expiresIn: "7d" });
  return json({ ok: true, token }, 200, setAuthCookie(token));
};
