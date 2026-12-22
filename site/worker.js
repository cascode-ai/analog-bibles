// API for visitor analytics and redirects for legacy reader links.
import { routeAnalyticsRequest } from "./analytics.js";
import { chapterTitles } from "./chapter-titles.mjs";
import exercises from "../exercises.json" with { type: "json" };

export { AnalyticsDO } from "./analytics.js";

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const books = { R: "razavi", G: "gray", A: "allen", grsim: "gray", alsim: "allen" };
const escapeHtml = (s) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;")
  .replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function problemMeta(id, lang) {
  const { ex, ch } = exercises[id];
  const book = books[id.includes("-") ? id.split("-")[0] : id[0]];
  const name = book[0].toUpperCase() + book.slice(1);
  const zh = lang === "zh";
  const number = ex.replace(/(?:,\s*|\s+\()Fig\.\s+.*$/i, "");
  const title = escapeHtml(`${name} · ${zh ? "习题" : "Problem"} ${number} · ${id} | Analog Bibles`);
  const chapter = chapterTitles[book]?.[ch]?.[zh ? 0 : 1];
  const topic = chapter ? " · " + chapter : "";
  const description = escapeHtml(zh
    ? `${name} 第 ${ch} 章${topic}。查看习题 ${number} 的中英文题目与参考答案，也可以先藏起答案独立作答。`
    : `${name} Chapter ${ch}${topic}. Try Problem ${number} with the answer hidden, or read the problem and reference answer in English and Chinese.`);
  const link = "https://analog-bibles.tokenzhang.com/browse?id=" + encodeURIComponent(id) + "&amp;lang=";
  return `<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${link + lang}">
<link rel="alternate" hreflang="en" href="${link}en">
<link rel="alternate" hreflang="zh" href="${link}zh">
<link rel="alternate" hreflang="x-default" href="${link}en">
<meta property="og:type" content="article">
<meta property="og:locale" content="${zh ? "zh_CN" : "en_US"}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${link + lang}">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">`;
}

async function reader(request, env, url) {
  const id = url.searchParams.get("id");
  const shell = new URL("/reader-shell", url);
  if (url.pathname !== "/browse" || !id || !Object.hasOwn(exercises, id) ||
      !["GET", "HEAD"].includes(request.method)) {
    return env.ASSETS.fetch(new Request(shell, request));
  }
  // Do not reuse a conditional 304, range or validator from the shared shell.
  const response = await env.ASSETS.fetch(new Request(shell));
  if (response.status !== 200) return response;
  const lang = url.searchParams.get("lang") === "zh" ? "zh" : "en";
  const html = (await response.text()).replace('<html lang="en">', `<html lang="${lang}">`)
    .replace(/<!-- reader-meta -->[\s\S]*?<!-- \/reader-meta -->/, () => problemMeta(id, lang));
  const headers = new Headers(response.headers);
  for (const key of ["content-length", "content-encoding", "etag", "last-modified"]) headers.delete(key);
  headers.set("cache-control", "no-cache");
  return new Response(request.method === "HEAD" ? null : html, { headers });
}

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
      return reader(request, env, url);
    }
    return await routeAnalyticsRequest(request, env) ?? json({ error: "not found" }, 404);
  },
};
