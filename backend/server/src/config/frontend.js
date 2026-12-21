import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Pasta gerada por `npm run build` no frontend (site/frontend/dist).
// Pode ser trocada com FRONTEND_DIST no .env.
const DEFAULT_DIST = path.resolve(__dirname, "../../../../frontend/dist");

export const getFrontendDist = () => {
  const dist = process.env.FRONTEND_DIST
    ? path.resolve(process.env.FRONTEND_DIST)
    : DEFAULT_DIST;

  return fs.existsSync(path.join(dist, "index.html")) ? dist : null;
};

// Content-Security-Policy compatível com o site (React + Google Maps).
// Lista de domínios baseada na documentação do Maps JavaScript API.
export const contentSecurityPolicy = {
  directives: {
    defaultSrc: ["'self'"],
    scriptSrc: [
      "'self'",
      "'unsafe-eval'",
      "blob:",
      "https://*.googleapis.com",
      "https://*.gstatic.com",
      "https://*.google.com",
      "https://*.ggpht.com",
      "https://*.googleusercontent.com",
    ],
    styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
    fontSrc: ["'self'", "data:", "https://fonts.gstatic.com"],
    imgSrc: [
      "'self'",
      "data:",
      "blob:",
      "https://*.googleapis.com",
      "https://*.gstatic.com",
      "https://*.google.com",
      "https://*.googleusercontent.com",
      "https://*.ggpht.com",
    ],
    connectSrc: [
      "'self'",
      "data:",
      "blob:",
      "https://*.googleapis.com",
      "https://*.google.com",
      "https://*.gstatic.com",
    ],
    frameSrc: ["'self'", "https://*.google.com"],
    workerSrc: ["'self'", "blob:"],
    objectSrc: ["'none'"],
    baseUri: ["'self'"],
    formAction: ["'self'"],
    frameAncestors: ["'self'"],
    // A Hostinger já força HTTPS; sem isto o site também abre por http na rede local.
    upgradeInsecureRequests: null,
  },
};

// Serve os arquivos do site e devolve index.html para as rotas do React
// (assim um F5 em /postos funciona). Rotas /api nunca caem aqui.
export const serveFrontend = (app, dist) => {
  app.use(express.static(dist, {
    index: false,
    setHeaders: (res, filePath) => {
      // Arquivos em /assets têm hash no nome: podem ficar em cache por 1 ano.
      if (filePath.includes(`${path.sep}assets${path.sep}`)) {
        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      }
    },
  }));

  const indexHtml = path.join(dist, "index.html");

  // /assets fica de fora: arquivo inexistente ali deve dar 404, não HTML.
  app.get(/^(?!\/(api|assets)(\/|$)).*/, (req, res) => {
    res.setHeader("Cache-Control", "no-cache");
    res.sendFile(indexHtml);
  });
};
