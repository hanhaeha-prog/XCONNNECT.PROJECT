
import { mustAdmin, loadState, saveState, json, store } from "./_lib.mjs";
import { v4 as uuid } from "uuid";

export default async (req, ctx) => {
  if (req.method !== "POST") return json({ error: "method" }, 405);
  if (!mustAdmin(req)) return json({ error: "unauthorized" }, 401);

  const form = await req.formData();
  const scope = form.get("scope");
  const file = form.get("file");
  if (!scope || !file) return json({ error: "missing" }, 400);
  if (!["umum","pendopo","joglo"].includes(scope)) return json({ error: "bad_scope" }, 400);

  const key = `img/${uuid()}`;
  const s = store();
  await s.set(key, file, { metadata: { contentType: file.type || "application/octet-stream", name: file.name || "upload" } });

  const state = await loadState();
  const list = state.gallery[scope];
  const id = uuid();
  list.push({ id, is_local: true, key, sort: list.length });
  await saveState(state);

  return json({ ok: true, id, url: `/api/img?key=${encodeURIComponent(key)}` });
};
