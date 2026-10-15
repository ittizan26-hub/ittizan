// discover-nearby (SRS 3.4.3, 5.3)
// Calls Google Places API (New) Nearby Search server-side so the API key stays
// in Supabase secrets. The user's location is passed through to Google only:
// it is never stored and never logged.
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

// Pro-tier fields only. Adding fields such as rating or opening hours moves the
// request to a more expensive pricing tier with a smaller free quota.
const FIELD_MASK = [
  "places.id",
  "places.displayName",
  "places.formattedAddress",
  "places.location",
  "places.primaryType",
  "places.googleMapsUri",
].join(",");

const UNAVAILABLE = {
  error: "service_unavailable",
  message: "الخدمة غير متاحة مؤقتًا",
};

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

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

  // Validate input
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch (_) {
    return json({ error: "invalid_request", message: "Body must be JSON" }, 400);
  }
  const latitude = Number(body.latitude);
  const longitude = Number(body.longitude);
  if (
    body.latitude == null || body.longitude == null ||
    !Number.isFinite(latitude) || !Number.isFinite(longitude) ||
    latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180
  ) {
    return json({ error: "invalid_request", message: "latitude and longitude are required" }, 400);
  }
  const radius = Math.min(Math.max(Number(body.radius_meters) || 5000, 100), 50000);
  const maxResults = Math.min(Math.max(Math.trunc(Number(body.max_results)) || 10, 1), 20);
  const includedTypes = Array.isArray(body.included_types)
    ? body.included_types.filter((t): t is string => typeof t === "string" && /^[a-z_]+$/.test(t)).slice(0, 10)
    : [];
  const language = typeof body.language === "string" && /^[a-zA-Z-]{2,10}$/.test(body.language)
    ? body.language
    : "ar";

  // Fallback strategy (SRS 5.3): tell the user the feature is temporarily
  // unavailable instead of failing silently.
  const apiKey = Deno.env.get("GOOGLE_PLACES_API_KEY");
  if (!apiKey) {
    console.error("discover-nearby: GOOGLE_PLACES_API_KEY is not set");
    return json(UNAVAILABLE, 503);
  }

  const googleBody: Record<string, unknown> = {
    maxResultCount: maxResults,
    languageCode: language,
    locationRestriction: {
      circle: { center: { latitude, longitude }, radius },
    },
  };
  if (includedTypes.length > 0) googleBody.includedTypes = includedTypes;

  try {
    const res = await fetch("https://places.googleapis.com/v1/places:searchNearby", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": FIELD_MASK,
      },
      body: JSON.stringify(googleBody),
    });

    if (!res.ok) {
      // Log the status only. The request body holds the location, so it is never logged.
      console.error("discover-nearby: Google Places responded with status", res.status);
      return json(UNAVAILABLE, 503);
    }

    const data = await res.json();
    const places = (data.places ?? []).map((p: Record<string, any>) => ({
      place_id: p.id ?? null,
      place_name: p.displayName?.text ?? null,
      address: p.formattedAddress ?? null,
      latitude: p.location?.latitude ?? null,
      longitude: p.location?.longitude ?? null,
      primary_type: p.primaryType ?? null,
      maps_url: p.googleMapsUri ?? null,
    }));

    return json({ places });
  } catch (_) {
    console.error("discover-nearby: could not reach Google Places");
    return json(UNAVAILABLE, 503);
  }
});
