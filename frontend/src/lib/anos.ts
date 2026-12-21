/** Anos completos desde a fundação — atualiza sozinho a cada ano. */
export const anosDesde = (ano: number) => new Date().getFullYear() - ano;

export const ANO_FUNDACAO = 1972;
export const ANOS_DE_HISTORIA = anosDesde(ANO_FUNDACAO);
