/* GET /api/geo — келушінің шамамен қаласы мен координатасы (Cloudflare анықтайды).
   Мұхиттағы күннің орнын нақты есептеу үшін керек. Ешнәрсе сақталмайды. */
export async function onRequestGet({ request }) {
  const cf = request.cf || {};
  return new Response(
    JSON.stringify({ city: cf.city || "", region: cf.region || "", country: cf.country || "", lat: cf.latitude || null, lon: cf.longitude || null, tz: cf.timezone || "" }),
    { headers: { "content-type": "application/json", "cache-control": "private, max-age=600" } },
  );
}
