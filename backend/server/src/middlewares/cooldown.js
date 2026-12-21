const requests = new Map();

const COOLDOWN_MS = 15 * 1000;
const CLEANUP_INTERVAL_MS = 10 * 60 * 1000;

// Remove IPs antigos periodicamente para o Map não crescer para sempre.
setInterval(() => {
  const now = Date.now();
  for (const [ip, timestamp] of requests) {
    if (now - timestamp >= COOLDOWN_MS) requests.delete(ip);
  }
}, CLEANUP_INTERVAL_MS).unref();

export const cooldownMiddleware = (req, res, next) => {
  const ip = req.ip;
  const now = Date.now();

  const lastRequest = requests.get(ip);

  if (lastRequest && now - lastRequest < COOLDOWN_MS) {
    return res.status(429).json({
      success: false,
      message: "Aguarde alguns segundos antes de enviar novamente."
    });
  }

  // Só conta o cooldown quando o envio deu certo — um erro de validação
  // não deve bloquear o usuário de corrigir e reenviar.
  res.on("finish", () => {
    if (res.statusCode >= 200 && res.statusCode < 300) {
      requests.set(ip, Date.now());
    }
  });

  next();
};
