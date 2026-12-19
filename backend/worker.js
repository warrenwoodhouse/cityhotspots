/**
 * City Hotspots API scaffold for Cloudflare Workers + D1.
 *
 * This file is safe to commit because it contains no secrets.
 * META_APP_SECRET and SESSION_SECRET must be Worker secrets.
 */

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowedOrigin = env.ALLOWED_ORIGIN || "";
  const headers = {
    "Access-Control-Allow-Methods": "GET,POST,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type,Authorization",
    "Vary": "Origin"
  };

  if (origin && origin === allowedOrigin) {
    headers["Access-Control-Allow-Origin"] = origin;
  }

  return headers;
}

function json(request, env, body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders(request, env)
    }
  });
}

async function verifyMetaAccessToken(accessToken, env) {
  if (!env.META_APP_ID || !env.META_APP_SECRET) {
    throw new Error("Meta backend secrets are not configured");
  }

  const version = env.GRAPH_VERSION || "v26.0";
  const appAccessToken = `${env.META_APP_ID}|${env.META_APP_SECRET}`;
  const url = new URL(`https://graph.facebook.com/${version}/debug_token`);
  url.searchParams.set("input_token", accessToken);
  url.searchParams.set("access_token", appAccessToken);

  const response = await fetch(url);
  if (!response.ok) throw new Error("Meta token verification failed");

  const payload = await response.json();
  const data = payload.data || {};

  if (!data.is_valid || String(data.app_id) !== String(env.META_APP_ID) || !data.user_id) {
    throw new Error("Meta token is not valid for City Hotspots");
  }

  return data;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(request, env) });
    }

    if (url.pathname === "/health" && request.method === "GET") {
      return json(request, env, {
        ok: true,
        service: "city-hotspots-api",
        databaseConfigured: Boolean(env.DB),
        metaConfigured: Boolean(env.META_APP_ID && env.META_APP_SECRET)
      });
    }

    if (url.pathname === "/auth/meta" && request.method === "POST") {
      let body;
      try {
        body = await request.json();
      } catch {
        return json(request, env, { ok: false, error: "Invalid JSON" }, 400);
      }

      if (!body.accessToken || typeof body.accessToken !== "string") {
        return json(request, env, { ok: false, error: "Missing access token" }, 400);
      }

      try {
        await verifyMetaAccessToken(body.accessToken, env);
      } catch {
        return json(request, env, { ok: false, error: "Meta login could not be verified" }, 401);
      }

      // TODO before public launch:
      // 1. Fetch the Meta profile with the verified token.
      // 2. Upsert the user in D1.
      // 3. Claim guest progress if supplied and validated.
      // 4. Create a revocable session and return only the session token.
      return json(request, env, {
        ok: false,
        error: "Meta token verified, but account sessions are not implemented yet"
      }, 501);
    }

    if (url.pathname === "/venues" && request.method === "GET") {
      if (!env.DB) {
        return json(request, env, { ok: false, error: "Database is not configured" }, 503);
      }

      const result = await env.DB.prepare(`
        SELECT slug, name, city, area, category, blurb,
               visited_points AS visitedPoints,
               rating_total AS ratingTotal,
               rating_count AS ratingCount,
               bounty_points AS bountyPoints
        FROM venues
        ORDER BY visited_points ASC, rating_count ASC, bounty_points DESC
      `).all();

      return json(request, env, { ok: true, venues: result.results || [] });
    }

    return json(request, env, { ok: false, error: "Not found" }, 404);
  }
};
