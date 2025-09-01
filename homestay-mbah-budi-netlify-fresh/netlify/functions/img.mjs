
import { json, store } from "./_lib.mjs";

export default async (req) => {
  const url = new URL(req.url);
  const key = url.searchParams.get("key");
  if (!key) return json({ error: "missing_key" }, 400);
  const s = store();
  const { body, metadata } = await s.getWithMetadata(key);
  if (!body) return new Response("Not found", { status: 404 });
  const ct = metadata?.contentType || "application/octet-stream";
  return new Response(body, { status: 200, headers: { "Content-Type": ct, "Cache-Control": "public, max-age=31536000, immutable" } });
};
