import express from "express";
import { getVagasPool } from "../config/vagasDb.js";
import { HttpError } from "../utils/httpError.js";

// Vagas abertas cadastradas no Portal de Vagas (usadas no carrossel do /contato).
// Uma vaga some do site no instante em que o prazo acaba, mesmo antes de o
// portal mudar o status dela para "expirada".
const router = express.Router();

const ABERTA = "v.status = 'aberta' AND (v.expira_em IS NULL OR v.expira_em > UTC_TIMESTAMP())";

router.get("/", async (req, res) => {
  const pool = getVagasPool();
  res.setHeader("Cache-Control", "no-cache");
  if (!pool) return res.json({ vagas: [] });

  try {
    const [linhas] = await pool.query(
      `SELECT v.id, v.titulo, u.nome AS unidade, u.endereco, u.cidade, v.descricao,
              v.imagem IS NOT NULL AS tem_imagem,
              COALESCE(v.atualizado_em, v.criado_em) AS versao
         FROM vagas v
         JOIN unidades u ON u.id = v.unidade_id
        WHERE ${ABERTA}
        ORDER BY v.criado_em DESC
        LIMIT 50`,
    );

    // O prazo da vaga não é enviado: ele aparece só no portal.
    const vagas = linhas.map((v) => ({
      id: v.id,
      titulo: v.titulo,
      unidade: v.unidade,
      endereco: v.endereco,
      cidade: v.cidade,
      descricao: v.descricao,
      imagemUrl: v.tem_imagem ? `/api/vagas/${v.id}/imagem?v=${new Date(v.versao).getTime()}` : null,
    }));

    return res.json({ vagas });
  } catch (error) {
    console.error("Falha ao ler as vagas:", error.message);
    throw new HttpError(503, "Vagas indisponíveis no momento.");
  }
});

router.get("/:id/imagem", async (req, res) => {
  const pool = getVagasPool();
  const id = Number(req.params.id);
  if (!pool || !Number.isInteger(id) || id <= 0) throw new HttpError(404, "Imagem não encontrada.");

  const [[vaga]] = await pool.query(
    `SELECT v.imagem, v.imagem_tipo FROM vagas v WHERE v.id = ? AND ${ABERTA}`,
    [id],
  );
  if (!vaga?.imagem) throw new HttpError(404, "Imagem não encontrada.");

  // A URL muda (?v=) quando a vaga é editada, então pode ficar em cache.
  res.setHeader("Content-Type", vaga.imagem_tipo || "image/webp");
  res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
  return res.send(vaga.imagem);
});

export default router;
