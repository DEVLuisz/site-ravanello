// Lista única de origens autorizadas (usada pelo CORS e pelo originMiddleware).
// Configure ALLOWED_ORIGINS no .env (separadas por vírgula). Se não existir,
// usa os mesmos valores que estavam fixos no código antes.
const DEFAULT_ORIGINS = [
  "http://localhost:5173",
  "http://localhost:8080",
];

export const getAllowedOrigins = () => {
  const fromEnv = (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  const base = fromEnv.length ? fromEnv : DEFAULT_ORIGINS;

  return [...new Set([...base, process.env.FRONTEND_URL].filter(Boolean))];
};
