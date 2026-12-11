// API for visitor analytics and redirects for legacy reader links.
import { routeAnalyticsRequest } from "./analytics.js";

export { AnalyticsDO } from "./analytics.js";

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;
    if (!pathname.startsWith("/api/")) {
      // Normalize bare /zh to /zh/ so relative links and canonical URLs stay aligned.
      if (pathname === "/zh") {
        const zhUrl = new URL(url);
        zhUrl.pathname = "/zh/";
        return Response.redirect(zhUrl.toString(), 308);
      }
      // Wafer Floorplan homepages (/ -> dist/index.html, /zh/ -> dist/zh/index.html),
      // while forwarding legacy root deep links (?id= or ?scope=) to /browse.
      if (pathname === "/") {
        if (url.searchParams.has("id") || url.searchParams.has("scope")) {
          const browseUrl = new URL(url);
          browseUrl.pathname = "/browse";
          return Response.redirect(browseUrl.toString(), 308);
        }
        return env.ASSETS.fetch(new Request(new URL("/", url), request));
      }
      if (pathname === "/zh/")
        return env.ASSETS.fetch(new Request(new URL("/zh/", url), request));
      // The analytics dashboard and the privacy notice are pages of their own.
      if (/^\/(analytics|privacy)\/?$/.test(pathname))
        return env.ASSETS.fetch(new Request(new URL(`/${pathname.split("/")[1]}`, url), request));
      // Keep old question bookmarks working without accepting review credentials.
      if (pathname === "/review" || pathname === "/review/") {
        url.pathname = "/browse";
        url.searchParams.delete("status");
        url.searchParams.delete("key");
        return Response.redirect(url.toString(), 302);
      }
      // Serve the reader for other page paths.
      // Asking assets for "/browse" (dist/browse.html, not "/browse.html" which
      // redirects) serves the SPA while keeping the browser address intact.
      return env.ASSETS.fetch(new Request(new URL("/browse", url), request));
    }
    return await routeAnalyticsRequest(request, env) ?? json({ error: "not found" }, 404);
  },
};
