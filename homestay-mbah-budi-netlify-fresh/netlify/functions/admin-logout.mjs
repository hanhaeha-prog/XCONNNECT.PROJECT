
import { json, clearAuthCookie } from "./_lib.mjs";
export default async (req) => json({ ok: true }, 200, clearAuthCookie());
