
import { mustAdmin, loadState, saveState, json } from "./_lib.mjs";
import { v4 as uuid } from "uuid";

export default async (req) => {
  if (req.method !== "POST") return json({ error: "method" }, 405);
  if (!mustAdmin(req)) return json({ error: "unauthorized" }, 401);
  const { scope, url } = await req.json();
  if (!scope || !url) return json({ error: "missing" }, 400);
  if (!["umum","pendopo","joglo"].includes(scope)) return json({ error: "bad_scope" }, 400);
  const state = await loadState();
  const list = state.gallery[scope];
  const id = uuid();
  list.push({ id, url, is_local: false, sort: list.length });
  await saveState(state);
  return json({ ok: true, id });
};
