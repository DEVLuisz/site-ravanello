import { getAllowedOrigins } from "../config/origins.js";

export const originMiddleware = (req, res, next) => {
  const origin = req.headers.origin;
  const referer = req.headers.referer;
  const allowedOrigins = getAllowedOrigins();

  // Em desenvolvimento, ferramentas como Postman podem vir sem origin.
  // Em produção mantenha ALLOW_NO_ORIGIN=false.
  const allowNoOrigin = process.env.ALLOW_NO_ORIGIN === "true";

  if (!origin && !referer) {
    if (allowNoOrigin) {
      return next();
    }

    return res.status(403).json({
      success: false,
      message: "Origem não permitida."
    });
  }

  if (origin && allowedOrigins.includes(origin)) {
    return next();
  }

  if (referer && allowedOrigins.some((allowedOrigin) => referer.startsWith(`${allowedOrigin}/`) || referer === allowedOrigin)) {
    return next();
  }

  return res.status(403).json({
    success: false,
    message: "Origem não permitida."
  });
};
