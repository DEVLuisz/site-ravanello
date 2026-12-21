import express from "express";
import cors from "cors";
import compression from "compression";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import multer from "multer";
import path from "node:path";
import { fileURLToPath } from "node:url";

import contactRoutes from "./routes/contactRoutes.js";
import vagasRoutes from "./routes/vagasRoutes.js";
import { getAllowedOrigins } from "./config/origins.js";
import { HttpError } from "./utils/httpError.js";
import { contentSecurityPolicy, getFrontendDist, serveFrontend } from "./config/frontend.js";

// Lê backend/.env independentemente da pasta de onde o servidor foi iniciado.
// Na Hostinger as variáveis são definidas no painel e têm prioridade.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const frontendDist = getFrontendDist();

const app = express();

// Quando o backend recebe as requisições através de um proxy (proxy do Vite,
// nginx etc.), o IP real do visitante vem no header X-Forwarded-For.
// TRUST_PROXY diz quais proxies são confiáveis (ex.: "loopback,10.0.0.5" ou "1").
// Sem isso, todos os visitantes aparecem com o IP do proxy e o rate limit
// passa a valer para o site inteiro.
if (process.env.TRUST_PROXY) {
  const value = process.env.TRUST_PROXY.trim();
  app.set("trust proxy", /^\d+$/.test(value) ? Number(value) : value);
}

app.use(helmet({
  // Só faz sentido quando este servidor também entrega o site.
  contentSecurityPolicy: frontendDist ? contentSecurityPolicy : true,
}));

// Compacta (gzip) HTML, JS, CSS e JSON: o JS principal cai de ~320 KB para ~100 KB.
app.use(compression());

// CORS só na API: os arquivos do site (JS, CSS, imagens) não podem ser
// bloqueados por origem, senão o próprio site quebra.
app.use("/api", cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);

    if (getAllowedOrigins().includes(origin)) {
      return callback(null, true);
    }

    return callback(new HttpError(403, "Origem não permitida."));
  }
}));

app.use(express.json({ limit: "100kb" }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    return res.status(429).json({
      success: false,
      message: "Muitas tentativas. Tente novamente mais tarde."
    });
  }
});

app.use("/api/contact", contactLimiter);
app.use("/api/contact", contactRoutes);

// Leitura das vagas: limite folgado, só para barrar abuso.
const vagasLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    return res.status(429).json({
      success: false,
      message: "Muitas requisições. Tente novamente em instantes."
    });
  }
});

app.use("/api/vagas", vagasLimiter);
app.use("/api/vagas", vagasRoutes);

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "API rodando 🚀"
  });
});

if (frontendDist) {
  serveFrontend(app, frontendDist);
  console.log(`Servindo o site a partir de ${frontendDist}`);
} else {
  app.get("/", (req, res) => {
    res.json({
      success: true,
      message: "API rodando 🚀"
    });
  });
}

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Rota não encontrada."
  });
});

// Tratamento central de erros: sempre responde JSON, nunca expõe stack trace.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    const message = err.code === "LIMIT_FILE_SIZE"
      ? "Arquivo muito grande. O limite é 2MB."
      : "Erro no envio do arquivo.";

    return res.status(400).json({ success: false, message });
  }

  if (err instanceof HttpError) {
    return res.status(err.status).json({ success: false, message: err.message });
  }

  if (err?.type === "entity.too.large") {
    return res.status(413).json({ success: false, message: "Requisição muito grande." });
  }

  console.error("ERRO NÃO TRATADO:", err);

  return res.status(500).json({
    success: false,
    message: "Erro interno. Tente novamente mais tarde."
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
