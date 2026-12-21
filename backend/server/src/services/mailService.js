import nodemailer from "nodemailer";

const escapeHtml = (value = "") => {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
};

let transporter;

// Reaproveita a mesma conexão SMTP entre envios.
const getTransporter = () => {
  if (!transporter) {
    const port = Number(process.env.MAIL_PORT);

    transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port,
      // 465 = TLS direto; 587 = STARTTLS.
      secure: port === 465,
      // Exige criptografia: se o servidor não oferecer STARTTLS, o envio falha
      // em vez de mandar a senha e o conteúdo em texto puro.
      requireTLS: process.env.MAIL_REQUIRE_TLS !== "false",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });
  }

  return transporter;
};

export const sendWorkWithUsMail = async ({
  nome,
  email,
  telefone,
  assunto,
  vaga,
  mensagem,
  file,
}) => {
  await getTransporter().sendMail({
    from: `"Site - Trabalhe Conosco" <${process.env.MAIL_USER}>`,
    replyTo: email,
    to: process.env.MAIL_TO_TRABALHE_CONOSCO,
    // Quebras de linha no assunto do e-mail são removidas por segurança.
    subject: vaga
      ? `Novo currículo pelo site: ${vaga.replace(/[\r\n]+/g, " ")}`
      : "Novo currículo recebido pelo site",
    html: `
      <h2>Novo currículo recebido pelo site</h2>

      ${vaga ? `<p><b>Vaga:</b> ${escapeHtml(vaga)}</p>` : ""}
      <p><b>Nome:</b> ${escapeHtml(nome)}</p>
      <p><b>E-mail:</b> ${escapeHtml(email)}</p>
      <p><b>Telefone:</b> ${escapeHtml(telefone || "Não informado")}</p>
      <p><b>Assunto:</b> ${escapeHtml(assunto)}</p>

      <hr />

      <p><b>Mensagem:</b></p>
      <p>${escapeHtml(mensagem).replaceAll("\n", "<br />")}</p>
    `,
    attachments: file
      ? [
          {
            filename: file.originalname,
            content: file.buffer,
            contentType: file.mimetype,
          },
        ]
      : [],
  });
};

export const sendCommunicationChannelMail = async ({
  identificacao,
  unidade,
  tipoDenuncia,
  frequenciaOcorrencia,
  testemunhas,
  mensagem,
}) => {
  await getTransporter().sendMail({
    from: `"Site - Canal de Comunicação" <${process.env.MAIL_USER}>`,
    to: process.env.MAIL_TO_CANAL,
    subject: "Nova denúncia recebida pelo Canal de Comunicação",
    html: `
      <h2>Nova denúncia recebida pelo Canal de Comunicação</h2>

      <p><b>Identificação:</b> ${escapeHtml(identificacao || "Não informado")}</p>
      <p><b>Unidade:</b> ${escapeHtml(unidade)}</p>
      <p><b>Tipo de denúncia:</b> ${escapeHtml(tipoDenuncia)}</p>
      <p><b>Frequência da ocorrência:</b> ${escapeHtml(frequenciaOcorrencia)}</p>
      <p><b>Existiram testemunhas?</b> ${escapeHtml(testemunhas)}</p>

      <hr />

      <p><b>Descrição do ocorrido:</b></p>
      <p>${escapeHtml(mensagem).replaceAll("\n", "<br />")}</p>
    `,
  });
};

// ---------------------------------------------------------------------------
// Log para o suporte: um e-mail curto de OK ou de ERRO (com o detalhe do erro).
// Sem dados pessoais do candidato (LGPD): só vaga, arquivo e data.

const SUPORTE_PADRAO = "suporte@gruporavanello.com.br";

const dataHoraBrasilia = () =>
  new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });

// Junta o que ajuda a diagnosticar: mensagem, código e resposta do SMTP, pilha.
const descreverErro = (erro) => {
  if (!erro) return [];
  const campos = [
    ["Mensagem", erro.message || String(erro)],
    ["Código", erro.code],
    ["Resposta do servidor de e-mail", erro.response],
    ["Código SMTP", erro.responseCode],
    ["Comando SMTP", erro.command],
  ];
  return campos.filter(([, valor]) => valor !== undefined && valor !== null && valor !== "");
};

export const sendSupportLogMail = async ({ sucesso, titulo, detalhes = [], erro }) => {
  const status = sucesso ? "OK" : "ERRO";
  const linhas = [
    ["Data", dataHoraBrasilia()],
    ["Servidor", process.env.FRONTEND_URL || "não informado"],
    ...detalhes,
    ...descreverErro(erro),
  ];
  const pilha = erro?.stack ? `<pre style="white-space:pre-wrap">${escapeHtml(erro.stack)}</pre>` : "";

  await getTransporter().sendMail({
    from: `"Site - Log" <${process.env.MAIL_USER}>`,
    to: process.env.MAIL_TO_SUPORTE || SUPORTE_PADRAO,
    subject: `[Site] ${status} - ${titulo}`.replace(/[\r\n]+/g, " "),
    html: `
      <h2 style="color:${sucesso ? "#15803d" : "#C8102E"}">${status}: ${escapeHtml(titulo)}</h2>
      ${linhas.map(([rotulo, valor]) => `<p><b>${escapeHtml(rotulo)}:</b> ${escapeHtml(valor)}</p>`).join("")}
      ${pilha}
    `,
  });
};

/** Envia o log sem atrasar nem derrubar a resposta ao visitante. */
export const notificarSuporte = (dados) => {
  sendSupportLogMail(dados).catch((erro) => {
    console.error("Falha ao enviar o log para o suporte:", erro.message);
  });
};

export const sendCommunicationChannelNotificationMail = async () => {
  await getTransporter().sendMail({
    from: `"Site - Notificação" <${process.env.MAIL_USER}>`,
    to: process.env.MAIL_TO_CANAL_NOTIFY,
    subject: "Nova denúncia recebida",
    html: `
      <h2>Nova denúncia recebida</h2>
      <p>Uma nova denúncia foi enviada pelo Canal de Comunicação do site.</p>
      <p>Verifique o e-mail responsável pelo canal para acessar as informações completas.</p>
    `,
  });
};
