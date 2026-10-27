// discover-nearby (SRS 3.4.3, 5.3) — OpenStreetMap version (decision 2026-10-27)
// The app sends the user's location (or a typed area) to this function, and the
// function queries OpenStreetMap (Overpass for places, Nominatim for area names).
// The location reaches OpenStreetMap from our server only: it is never stored and
// never logged, and the user's device/IP is not exposed to the third party.
// Only place types defined below can be searched, so the function cannot be used
// to run arbitrary Overpass queries.
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

// Identifies the app to OpenStreetMap services, as their usage policies require.
const USER_AGENT = "Ittizan/1.0 (Al-Wafa Family Association; ittizan26@gmail.com)";
const OVERPASS_URL = "https://overpass-api.de/api/interpreter";
const NOMINATIM_URL = "https://nominatim.openstreetmap.org/search";

type Cond = [string, string[] | string | true, ("rx" | "not")?];

// Place types and their OpenStreetMap tag filters (same as PF in the frontend).
const PLACE_FILTERS: Record<string, { c: Cond[] }[]> = {
  pl1: [{ c: [["craft", ["pottery", "ceramics"]]] }, { c: [["shop", ["ceramics"]]] }],
  pl2: [
    { c: [["route", ["hiking", "foot", "walking"]]] },
    { c: [["leisure", ["track"]], ["sport", ["running", "walking"]]] },
    { c: [["highway", ["pedestrian"]]] },
    { c: [["leisure", ["nature_reserve"]]] },
  ],
  pl3: [{ c: [["tourism", ["viewpoint"]]] }, { c: [["tourism", ["attraction"]]] }],
  pl4: [{ c: [["shop", ["games"]]] }, { c: [["amenity", ["cafe"]], ["name", "board|لوح|ألعاب|games", "rx"]] }],
  pl5: [
    { c: [["craft", ["handicraft", "pottery", "ceramics", "sewing", "weaver", "knitter", "embroiderer", "glassblower", "paper", "candlemaker", "bookbinder", "basket_maker", "leather"]]] },
    { c: [["amenity", ["makerspace"]]] },
  ],
  pl6: [{ c: [["amenity", ["arts_centre", "community_centre", "theatre"]]] }],
  pl7: [{ c: [["leisure", ["park", "garden"]], ["access", ["private", "no", "customers"], "not"]] }],
  pl8: [{ c: [["amenity", ["library"]]] }],
  pl9: [{ c: [["tourism", ["gallery", "museum"]]] }],
  pl10: [{ c: [["sport", ["padel"]]] }],
  pl11: [
    { c: [["leisure", ["swimming_pool"]], ["access", ["private", "no"], "not"]] },
    { c: [["leisure", ["sports_centre"]], ["sport", ["swimming"]]] },
  ],
  pl12: [
    { c: [["route", ["bicycle", "mtb"]]] },
    { c: [["highway", ["cycleway"]]] },
    { c: [["leisure", ["track"]], ["sport", ["cycling"]]] },
  ],
  pl13: [{ c: [["amenity", ["cafe"]]] }],
  pl14: [{ c: [["shop", ["books"]]] }],
  pl15: [{ c: [["amenity", ["arts_centre"]]] }, { c: [["shop", ["art"]]] }],
  pl16: [
    { c: [["natural", ["beach"]]] },
    { c: [["man_made", ["pier"]]] },
    { c: [["leisure", ["beach_resort", "marina"]]] },
  ],
};

// Same tag-condition syntax as condQ() in the frontend.
export function condQ(c: Cond[]): string {
  return c.map(([k, v, m]) => {
    if (v === true) return `["${k}"]`;
    if (m === "rx") return `["${k}"~"${v}",i]`;
    if (m === "not") return `["${k}"!~"^(${(v as string[]).join("|")})$"]`;
    return `["${k}"~"(^|;)(${(v as string[]).join("|")})(;|$)"]`;
  }).join("");
}

export function buildOverpassQuery(placeType: string, lat: number, lon: number, radius: number): string | null {
  const filters = PLACE_FILTERS[placeType];
  if (!filters) return null;
  const parts = filters.map((f) => `nwr["name"]${condQ(f.c)}(around:${radius},${lat},${lon});`).join("");
  return `[out:json][timeout:25];(${parts});out center 80;`;
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

const UNAVAILABLE = { error: "service_unavailable", code: "net", message: "الخدمة غير متاحة مؤقتًا" };

function getSecretKey(): string {
  const keys = Deno.env.get("SUPABASE_SECRET_KEYS");
  if (keys) {
    try {
      const parsed = JSON.parse(keys);
      if (parsed?.default) return parsed.default;
    } catch (_) { /* fall through to the legacy key */ }
  }
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
}

function validCoords(lat: number, lon: number): boolean {
  return Number.isFinite(lat) && Number.isFinite(lon) && lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180;
}

async function geocode(query: string): Promise<Response> {
  const url = `${NOMINATIM_URL}?format=json&limit=1&accept-language=ar&countrycodes=sa&q=${encodeURIComponent(query)}`;
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) {
    console.error("discover-nearby: Nominatim responded with status", res.status);
    return json(UNAVAILABLE, 503);
  }
  const data = await res.json();
  if (!Array.isArray(data) || data.length === 0) {
    return json({ error: "not_found", code: "noarea" }, 404);
  }
  return json({ latitude: Number(data[0].lat), longitude: Number(data[0].lon) });
}

async function nearby(placeType: string, lat: number, lon: number, radius: number): Promise<Response> {
  const query = buildOverpassQuery(placeType, lat, lon, radius);
  if (!query) return json({ error: "invalid_request", message: "Unknown place_type" }, 400);
  const res = await fetch(OVERPASS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", "User-Agent": USER_AGENT },
    body: "data=" + encodeURIComponent(query),
  });
  if (!res.ok) {
    // Status only: the query contains the location, so it is never logged.
    console.error("discover-nearby: Overpass responded with status", res.status);
    return json(UNAVAILABLE, 503);
  }
  const data = await res.json();
  // Same shape as Overpass JSON, so the frontend's parseOSM() works unchanged.
  const elements = (data.elements ?? []).map((e: Record<string, unknown>) => ({
    type: e.type, id: e.id, lat: e.lat, lon: e.lon, center: e.center, tags: e.tags,
  }));
  return json({ elements });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);

  // Signed-in users only: validate the caller's access token with Supabase Auth.
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, getSecretKey(), {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "unauthorized" }, 401);
  const { data: userData, error: userError } = await admin.auth.getUser(token);
  if (userError || !userData?.user) return json({ error: "unauthorized" }, 401);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch (_) {
    return json({ error: "invalid_request", message: "Body must be JSON" }, 400);
  }

  try {
    if (body.action === "geocode") {
      const q = typeof body.query === "string" ? body.query.trim() : "";
      if (!q || q.length > 120) return json({ error: "invalid_request", code: "noarea" }, 400);
      return await geocode(q);
    }
    if (body.action === "nearby") {
      const lat = Number(body.latitude), lon = Number(body.longitude);
      if (body.latitude == null || body.longitude == null || !validCoords(lat, lon)) {
        return json({ error: "invalid_request", message: "latitude and longitude are required" }, 400);
      }
      const radius = Math.min(Math.max(Math.trunc(Number(body.radius_meters)) || 7000, 500), 15000);
      return await nearby(String(body.place_type ?? ""), lat, lon, radius);
    }
    return json({ error: "invalid_request", message: "action must be 'nearby' or 'geocode'" }, 400);
  } catch (_) {
    console.error("discover-nearby: could not reach OpenStreetMap");
    return json(UNAVAILABLE, 503);
  }
});
