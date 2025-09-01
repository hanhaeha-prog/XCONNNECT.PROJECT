
import { loadState, json } from "./_lib.mjs";

export default async (req) => {
  const state = await loadState();
  const withUrls = (arr) => arr.map((g) => {
    if (g.is_local && g.key) {
      return { ...g, url: `/api/img?key=${encodeURIComponent(g.key)}` };
    }
    return g;
  });
  const out = {
    pricing: state.pricing,
    amenities: state.amenities,
    gallery: {
      umum: withUrls(state.gallery.umum),
      pendopo: withUrls(state.gallery.pendopo),
      joglo: withUrls(state.gallery.joglo)
    }
  };
  return json(out);
};
