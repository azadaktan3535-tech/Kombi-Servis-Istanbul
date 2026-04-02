import express, { type Express } from "express";
import compression from "compression";
import fs from "fs";
import path from "path";

type RenderFn = (url: string) => string;
let ssrRender: RenderFn | null = null;
let ssrLoadAttempted = false;

const htmlCache = new Map<string, { html: string; ts: number }>();
const CACHE_TTL_MS = 20 * 60 * 1000;

function isCacheable(url: string): boolean {
  const p = url.split("?")[0];
  if (p === "/" || p === "") return true;
  if (p.endsWith("-kombi-servisi")) return true;
  if (p.startsWith("/hizmet/")) return true;
  if (p.startsWith("/makale/")) return true;
  if (p === "/makaleler") return true;
  if (p === "/ilceler") return true;
  if (p === "/hakkimizda") return true;
  if (p === "/iletisim") return true;
  return false;
}

function extractAndInjectMeta(appHtml: string, baseHtml: string): string {
  const titleMatch = appHtml.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descMatch = appHtml.match(/<meta[^>]*name=["']description["'][^>]*>/i);
  const canonicalMatch = appHtml.match(/<link[^>]*rel=["']canonical["'][^>]*>/i);
  const ogTitleMatch = appHtml.match(/<meta[^>]*property=["']og:title["'][^>]*>/i);
  const ogDescMatch = appHtml.match(/<meta[^>]*property=["']og:description["'][^>]*>/i);
  const ogUrlMatch = appHtml.match(/<meta[^>]*property=["']og:url["'][^>]*>/i);
  const ogTypeMatch = appHtml.match(/<meta[^>]*property=["']og:type["'][^>]*>/i);
  const keywordsMatch = appHtml.match(/<meta[^>]*name=["']keywords["'][^>]*>/i);

  let headTags = "";
  if (titleMatch) headTags += titleMatch[0] + "\n  ";
  if (descMatch) headTags += descMatch[0] + "\n  ";
  if (keywordsMatch) headTags += keywordsMatch[0] + "\n  ";
  if (canonicalMatch) headTags += canonicalMatch[0] + "\n  ";
  if (ogTitleMatch) headTags += ogTitleMatch[0] + "\n  ";
  if (ogDescMatch) headTags += ogDescMatch[0] + "\n  ";
  if (ogUrlMatch) headTags += ogUrlMatch[0] + "\n  ";
  if (ogTypeMatch) headTags += ogTypeMatch[0] + "\n  ";

  let result = baseHtml;
  if (headTags) {
    result = result.replace("</head>", `  ${headTags.trim()}\n</head>`);
  }
  return result;
}

async function getSsrRender(): Promise<RenderFn | null> {
  if (ssrLoadAttempted) return ssrRender;
  ssrLoadAttempted = true;

  try {
    const ssrPath = path.resolve(__dirname, "server", "entry-server.js");
    if (fs.existsSync(ssrPath)) {
      const mod = await import(ssrPath);
      ssrRender = mod.render as RenderFn;
      console.log("SSR renderer loaded successfully");
    } else {
      console.log("SSR bundle not found, using SPA fallback");
    }
  } catch (e) {
    console.error("SSR bundle load failed:", e);
    ssrRender = null;
  }

  return ssrRender;
}

export function serveStatic(app: Express) {
  const distPath = path.resolve(__dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`,
    );
  }

  const indexHtmlPath = path.resolve(distPath, "index.html");
  const indexHtml = fs.readFileSync(indexHtmlPath, "utf-8");

  app.use(compression({ level: 6, threshold: 1024 }));

  app.use(
    "/assets",
    express.static(path.join(distPath, "assets"), {
      maxAge: "1y",
      immutable: true,
    }),
  );

  app.use(
    express.static(distPath, {
      index: false,
      maxAge: "1h",
    }),
  );

  app.use("/{*path}", async (req, res) => {
    const url = req.originalUrl || "/";
    const cacheable = isCacheable(url);

    if (cacheable) {
      const cached = htmlCache.get(url);
      if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
        return res
          .status(200)
          .set({
            "Content-Type": "text/html",
            "Cache-Control": "public, max-age=600, stale-while-revalidate=1200",
            "X-Cache": "HIT",
          })
          .send(cached.html);
      }
    }

    const render = await getSsrRender();

    if (render) {
      try {
        const appHtml = render(url);

        let base = indexHtml
          .replace("<!--ssr-outlet-->", appHtml)
          .replace("</style>", "#skeleton{display:none!important}</style>")
          .replace(
            "window.dataLayer=window.dataLayer||[];",
            "window.__SSR__=true;window.dataLayer=window.dataLayer||[];",
          );

        const html = extractAndInjectMeta(appHtml, base);

        if (cacheable) {
          htmlCache.set(url, { html, ts: Date.now() });
        }

        return res
          .status(200)
          .set({
            "Content-Type": "text/html",
            "Cache-Control": cacheable
              ? "public, max-age=600, stale-while-revalidate=1200"
              : "no-cache, no-store, must-revalidate",
            "X-Cache": "MISS",
          })
          .send(html);
      } catch (e) {
        console.error("SSR render error for", url, e);
        return res
          .set("Cache-Control", "no-cache, no-store, must-revalidate")
          .sendFile(indexHtmlPath);
      }
    } else {
      return res
        .set("Cache-Control", "no-cache, no-store, must-revalidate")
        .sendFile(indexHtmlPath);
    }
  });
}
