
import { mustAdmin, loadState, saveState, json, store } from "./_lib.mjs";

export default async (req) => {
  if (req.method !== "DELETE") return json({ error: "method" }, 405);
  if (!mustAdmin(req)) return json({ error: "unauthorized" }, 401);
  const { id } = await req.json();
  if (!id) return json({ error: "missing_id" }, 400);
  const state = await loadState();
  const scopes = ["umum","pendopo","joglo"];
  let removedKey = null;
  for (const sc of scopes) {
    const idx = state.gallery[sc].findIndex(x => x.id === id);
    if (idx >= 0) {
      const item = state.gallery[sc][idx];
      if (item.is_local && item.key) removedKey = item.key;
      state.gallery[sc].splice(idx, 1);
    }
  }
  await saveState(state);
  if (removedKey) {
    try { await store().delete(removedKey); } catch {}
  }
  return json({ ok: true });
};
