
import { getStore } from "@netlify/blobs";
import jwt from "jsonwebtoken";

const STORE_NAME = "joglo-mbah-budi";

export function store() {
  return getStore(STORE_NAME);
}

export const DEFAULTS = {
  pricing: {
    pendopo: { base: 750000, included: 6, extra: 50000 },
    joglo: { base: 1200000, included: 4, extra: 75000 },
    weekend: 0.10,
    longstay: { nights: 5, off: 0.12 }
  },
  amenities: {
    pendopo: [
      { label: "Ruang terbuka", enabled: true },
      { label: "Dapur", enabled: true },
      { label: "Parkir", enabled: true },
      { label: "Kamar mandi bersih", enabled: true }
    ],
    joglo: [
      { label: "AC", enabled: true },
      { label: "Wi‑Fi", enabled: true },
      { label: "Air panas", enabled: true },
      { label: "Sarapan", enabled: true }
    ]
  },
  gallery: { umum: [], pendopo: [], joglo: [] }
};

export async function loadState() {
  const s = store();
  const raw = await s.get("state.json");
  if (!raw) {
    await s.setJSON("state.json", DEFAULTS);
    return JSON.parse(JSON.stringify(DEFAULTS));
  }
  try {
    return JSON.parse(raw);
  } catch {
    return JSON.parse(JSON.stringify(DEFAULTS));
  }
}

export async function saveState(state) {
  const s = store();
  await s.setJSON("state.json", state);
  return { ok: true };
}

export function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...headers
    }
  });
}

export function getAuthCookie(req) {
  const h = req.headers.get("cookie") || "";
  const m = h.match(/(?:^|;\s*)token=([^;]+)/);
  return m ? decodeURIComponent(m[1]) : null;
}

export function setAuthCookie(token) {
  const secure = true;
  const attrs = [
    `token=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    secure ? "Secure" : ""
  ].filter(Boolean).join("; ");
  return { "Set-Cookie": attrs };
}

export function clearAuthCookie() {
  return { "Set-Cookie": "token=deleted; Path=/; Max-Age=0; SameSite=Lax" };
}

export function verifyAdmin(req) {
  try {
    const token = getAuthCookie(req) || (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
    if (!token) return null;
    const secret = process.env.JWT_SECRET || "dev-secret-change-this";
    const payload = jwt.verify(token, secret);
    if (payload.role !== "admin") return null;
    return payload;
  } catch (e) {
    return null;
  }
}

export function mustAdmin(req) {
  const ok = verifyAdmin(req);
  return ok ? ok : null;
}
