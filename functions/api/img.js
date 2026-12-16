/* GET /api/img?id=... — админкадан жүктелген сурет (портфолио, клиент файлдары). */
export async function onRequestGet({ request, env }) {
  const id = (new URL(request.url).searchParams.get("id") || "").replace(/[^a-z0-9]/g, "").slice(0, 40);
  if (!id || !env.LEADS) return new Response("not found", { status: 404 });
  const { value, metadata } = await env.LEADS.getWithMetadata("img:" + id, { type: "arrayBuffer" });
  if (value === null) return new Response("not found", { status: 404 });
  return new Response(value, {
    headers: { "content-type": (metadata && metadata.t) || "image/jpeg", "cache-control": "public, max-age=31536000, immutable", "x-content-type-options": "nosniff" },
  });
}
