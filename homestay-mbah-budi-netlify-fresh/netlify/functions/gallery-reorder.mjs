
import { mustAdmin, loadState, saveState, json } from "./_lib.mjs";

export default async (req) => {
  if (req.method !== "PUT") return json({ error: "method" }, 405);
  if (!mustAdmin(req)) return json({ error: "unauthorized" }, 401);
  const { scope, ids } = await req.json();
  if (!["umum","pendopo","joglo"].includes(scope) || !Array.isArray(ids)) return json({ error: "bad_input" }, 400);
  const state = await loadState();
  const map = new Map(ids.map((id, i) => [id, i]));
  state.gallery[scope].forEach(it => { it.sort = map.has(it.id) ? map.get(it.id) : it.sort; });
  state.gallery[scope].sort((a,b)=> (a.sort??0)-(b.sort??0));
  await saveState(state);
  return json({ ok: true });
};
