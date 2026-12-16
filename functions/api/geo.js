/* GET /api/geo — келушінің шамамен орны (Cloudflare request.cf).
   «Тірі мұхит» бетінде тәулік уақыты мен күннің орнын есептеу үшін керек.
   Ешнәрсе сақталмайды. */
import { json } from "./_store.js";

export async function onRequestGet({ request }) {
  const cf = request.cf || {};
  const lat = parseFloat(cf.latitude);
  const lon = parseFloat(cf.longitude);
  return json({
    ok: Number.isFinite(lat) && Number.isFinite(lon),
    city: cf.city || "",
    country: cf.country || "",
    tz: cf.timezone || "",
    lat: Number.isFinite(lat) ? lat : null,
    lon: Number.isFinite(lon) ? lon : null,
  });
}
