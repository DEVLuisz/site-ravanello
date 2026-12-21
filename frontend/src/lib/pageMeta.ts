// Título e descrição de cada página (SEO e compartilhamento em redes sociais).
export const SITE_URL = "https://gruporavanello.com.br";
const SITE_NAME = "Grupo Ravanello";

const DEFAULT_DESCRIPTION =
  "Grupo Ravanello: postos de combustíveis, Ceres TRR, lubrificantes e Hotel 10. Mais de 50 anos cuidando do sul do Brasil.";

export const pageMeta: Record<string, { title: string; description: string }> = {
  "/": {
    title: `${SITE_NAME} — Cuidar e servir sempre`,
    description: DEFAULT_DESCRIPTION,
  },
  "/sobre": {
    title: `Nossa história | ${SITE_NAME}`,
    description: "Desde 1972 em União da Vitória (PR): a trajetória da família Ravanello, da primeira bomba de combustível às cinco frentes de negócio.",
  },
  "/postos": {
    title: `Postos de combustíveis | ${SITE_NAME}`,
    description: "Seis postos no Paraná e em Santa Catarina, com Estação Café, conveniência e atendimento 24 horas.",
  },
  "/ceres": {
    title: `Ceres TRR — Diesel para empresas | ${SITE_NAME}`,
    description: "Transporte e revenda de diesel S-10 e S-500 para indústria, transporte e agronegócio, com três bases no PR e em SC.",
  },
  "/lubrificantes": {
    title: `Lubrificantes Ravanello | ${SITE_NAME}`,
    description: "Lubrificantes, aditivos, filtros, limpeza, car care e acessórios para revendas, oficinas e frotistas.",
  },
  "/hotel": {
    title: `Hotel 10 & Centro de Eventos Ouro Verde | ${SITE_NAME}`,
    description: "Hospedagem em União da Vitória e centro de eventos para até 500 pessoas.",
  },
  "/onde-estamos": {
    title: `Onde estamos | ${SITE_NAME}`,
    description: "Endereços, telefones e horários de todas as unidades do Grupo Ravanello no Paraná e em Santa Catarina.",
  },
  "/trabalhe-conosco": {
    title: `Trabalhe conosco | ${SITE_NAME}`,
    description: "Faça parte do Grupo Ravanello. Envie seu currículo para o nosso banco de talentos.",
  },
  "/contato": {
    title: `Contato | ${SITE_NAME}`,
    description: "Fale pelo WhatsApp com cada unidade, envie seu currículo ou use o Canal de Comunicação.",
  },
  "/area-do-cliente": {
    title: `Área do Cliente | ${SITE_NAME}`,
    description: "Aplicativo de fidelidade Ravanello Abastece e portal Frotaflex para consulta de faturas.",
  },
};

export const notFoundMeta = {
  title: `Página não encontrada | ${SITE_NAME}`,
  description: DEFAULT_DESCRIPTION,
};
