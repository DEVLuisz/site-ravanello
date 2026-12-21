import notaFiscalPdf from "@/assets/news/nota-fiscal-nf-e.pdf";

/**
 * Novidades da Área do Cliente (comunicados aos clientes).
 *
 * Para publicar uma nova: coloque o PDF em src/assets/news, importe-o aqui e
 * acrescente um item no INÍCIO da lista, com um `id` novo.
 *
 * Cada comunicado fica no site até o fim do dia `ate` (horário de Brasília).
 * Para estender ou encurtar, é só trocar essa data e fazer um novo deploy.
 * Enquanto houver comunicado no ar, a bolinha vermelha do menu
 * "Área do Cliente" fica acesa. Sem nenhum, a seção some da página.
 */
export type Novidade = {
  id: string;
  /** Data de publicação (AAAA-MM-DD). */
  data: string;
  /** Último dia no site (AAAA-MM-DD), inclusive. */
  ate: string;
  titulo: string;
  resumo: string;
  passos?: string[];
  aviso?: string;
  pdf: string;
  /** Nome do arquivo ao baixar. */
  arquivo: string;
};

const TODAS: Novidade[] = [
  {
    id: "nota-fiscal-nfe-2026-12",
    data: "2026-12-11",
    ate: "2026-12-31",
    titulo: "Para nota fiscal: atenção!",
    resumo:
      "A partir de 12 de dezembro de 2026, haverá mudanças nas regras de emissão de documentos fiscais. Para compras realizadas em nome de uma empresa, é importante solicitar a emissão da NF-e (modelo 55).",
    passos: [
      "Antes de pagar, informe ao atendente que a compra será realizada para sua empresa.",
      "Tenha em mãos o número do CNPJ e os dados cadastrais da empresa.",
      "Solicite a NF-e (modelo 55) antes da finalização da compra.",
    ],
    aviso:
      "Após a emissão da NFC-e (modelo 65), não se deve contar com a possibilidade de substituí-la por uma NF-e para a mesma operação.",
    pdf: notaFiscalPdf,
    arquivo: "Ravanello - Nota fiscal NF-e.pdf",
  },
];

// Fim do dia `ate` no horário de Brasília, seja qual for o fuso do visitante.
const noAr = (n: Novidade) => Date.now() <= new Date(`${n.ate}T23:59:59-03:00`).getTime();

/** Comunicados no ar agora (calculado ao abrir a página). */
export const novidadesNoAr = () => TODAS.filter(noAr);

/** Acende a bolinha do menu. */
export const temNovidadeNoAr = () => TODAS.some(noAr);

export const formatarData = (data: string) =>
  new Date(`${data}T12:00:00-03:00`).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  });
