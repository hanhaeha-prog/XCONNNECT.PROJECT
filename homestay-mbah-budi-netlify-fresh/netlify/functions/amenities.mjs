
import { mustAdmin, loadState, saveState, json } from "./_lib.mjs";

export default async (req) => {
  if (req.method !== "PUT") return json({ error: "method" }, 405);
  if (!mustAdmin(req)) return json({ error: "unauthorized" }, 401);
  const body = await req.json();
  const state = await loadState();
  state.amenities = body;
  await saveState(state);
  return json({ ok: true });
};
