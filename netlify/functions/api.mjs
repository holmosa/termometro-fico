import { getStore } from "@netlify/blobs";
import { handle } from "./lib.mjs";

export default async (req) => {
  if (req.method !== "POST") return Response.json({ error: "Usa POST." }, { status: 405 });
  const blobs = getStore({ name: "termometro", consistency: "strong" });
  const store = {
    get: k => blobs.get(k, { type: "json" }),
    set: (k, v) => blobs.setJSON(k, v),
    del: k => blobs.delete(k),
    list: async prefix => (await blobs.list({ prefix })).blobs.map(b => b.key)
  };
  try {
    const body = await req.json();
    return Response.json(await handle(body, store), { headers: { "cache-control": "no-store" } });
  } catch (e) {
    return Response.json({ error: e.message || "Error del servidor." }, { status: e.code || 500 });
  }
};

export const config = { path: "/api" };
