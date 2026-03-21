import express, { type Express } from "express";
import compression from "compression";
import fs from "fs";
import path from "path";

type RenderFn = (url: string) => string;
let ssrRender: RenderFn | null = null;
let ssrLoadAttempted = false;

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
    const render = await getSsrRender();

    if (render) {
      try {
        const appHtml = render(req.originalUrl || "/");
        const html = indexHtml
          .replace("<!--ssr-outlet-->", appHtml)
          .replace("</style>", "#skeleton{display:none!important}</style>")
          .replace(
            "window.dataLayer=window.dataLayer||[];",
            "window.__SSR__=true;window.dataLayer=window.dataLayer||[];",
          );
        res
          .status(200)
          .set({ "Content-Type": "text/html", "Cache-Control": "no-cache, no-store, must-revalidate" })
          .send(html);
      } catch (e) {
        console.error("SSR render error for", req.originalUrl, e);
        res
          .set("Cache-Control", "no-cache, no-store, must-revalidate")
          .sendFile(indexHtmlPath);
      }
    } else {
      res
        .set("Cache-Control", "no-cache, no-store, must-revalidate")
        .sendFile(indexHtmlPath);
    }
  });
}
