/* GET /api/content — сайттағы пакеттер мен портфолио (админкада өзгертіледі). */
import { getPacks, getWorks } from "./_store.js";

export async function onRequestGet({ env }) {
  const [packs, works] = await Promise.all([getPacks(env), getWorks(env)]);
  return new Response(JSON.stringify({ ok: true, packs: packs.filter((p) => p.on !== false), works: works.filter((w) => w.on !== false) }), {
    headers: { "content-type": "application/json", "cache-control": "public, max-age=30" },
  });
}
