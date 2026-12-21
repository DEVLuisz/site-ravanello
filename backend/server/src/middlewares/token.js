// O token só é exigido quando API_TOKEN está definido.
//
// - Com proxy na frente (Vite preview, nginx): defina API_TOKEN; o proxy
//   injeta o header x-api-key e chamadas diretas ao backend são recusadas.
// - Site e API no mesmo app Node (Hostinger): deixe API_TOKEN vazio. O
//   navegador fala direto com este servidor, então um token não protegeria
//   nada (ele teria de ir no JavaScript público). A proteção fica por conta
//   da checagem de origem, rate limit, cooldown e honeypot.
export const tokenMiddleware = (req, res, next) => {
  const expected = process.env.API_TOKEN;

  if (!expected) {
    return next();
  }

  if (req.headers["x-api-key"] !== expected) {
    return res.status(403).json({
      success: false,
      message: "Acesso negado."
    });
  }

  next();
};
