import {
  sendWorkWithUsMail,
  sendCommunicationChannelMail,
  sendCommunicationChannelNotificationMail,
  notificarSuporte,
} from "../services/mailService.js";
import { isFileContentValid } from "../utils/fileSignature.js";

const allowedSubjects = [
  "Canal de Comunicação",
  "Trabalhe Conosco",
];

const allowedComplaintTypes = [
  "Conduta inadequada",
  "Assédio ou discriminação",
  "Irregularidade, fraude ou descumprimento de normas",
];

const allowedOccurrenceFrequencies = [
  "Foi a primeira vez",
  "Ocorre de forma contínua",
  "Não tenho certeza",
];

const allowedWitnesses = ["Sim", "Não"];

const allowedWorkUnits = [
  "Posto Ipiranga",
  "Posto Carretão",
  "Posto Dragão",
  "Posto Ravanello",
  "Posto Carretão 2",
  "Posto Costa Brava",
  "Estação Café Ipiranga",
  "Estação Café Carretão",
  "Estação Café Dragão",
  "Estação Café Ravanello",
  "Estação Café Carretão 2",
  "Estação Café Costa Brava",
  "Lubrificantes Matriz",
  "Motor Oil",
  "Hotel 10",
  "JLM",
  "TRR Ceres Matriz",
  "TRR Ceres Coronel Vivida",
  "TRR Ceres Bom Jesus",
];

const sanitize = (value = "") => {
  return String(value)
    .trim()
    .replace(/[<>]/g, "");
};

const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validateMaxLength = (value, max) => {
  return !value || value.length <= max;
};

export const sendContactEmail = async (req, res) => {
  try {
    const honeypot = sanitize(req.body.website);

    if (honeypot) {
      return res.status(200).json({
        success: true,
        message: "Mensagem enviada com sucesso.",
      });
    }

    const subject = sanitize(req.body.subject);

    if (!subject || !allowedSubjects.includes(subject)) {
      return res.status(400).json({
        success: false,
        message: "Assunto inválido.",
      });
    }

    if (subject === "Trabalhe Conosco") {
      return await handleWorkWithUs(req, res);
    }

    if (subject === "Canal de Comunicação") {
      return await handleCommunicationChannel(req, res);
    }

    return res.status(400).json({
      success: false,
      message: "Assunto inválido.",
    });
  } catch (error) {
    console.error("ERRO NO ENVIO:", error);

    return res.status(500).json({
      success: false,
      message: "Erro interno ao enviar mensagem.",
    });
  }
};

const handleWorkWithUs = async (req, res) => {
  const name = sanitize(req.body.name);
  const company = sanitize(req.body.company);
  const email = sanitize(req.body.email);
  const phone = sanitize(req.body.phone);
  const subject = sanitize(req.body.subject);
  const message = sanitize(req.body.message);
  // Preenchido quando a pessoa clica em "Candidatar-se" numa vaga do carrossel.
  const vaga = sanitize(req.body.vaga);

  const file = req.file;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      message: "Preencha todos os campos obrigatórios.",
    });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "E-mail inválido.",
    });
  }

  if (!file) {
    return res.status(400).json({
      success: false,
      message: "Currículo obrigatório para Trabalhe Conosco.",
    });
  }

  if (!isFileContentValid(file)) {
    return res.status(400).json({
      success: false,
      message: "Arquivo inválido. Envie um PDF, DOC ou DOCX válido.",
    });
  }

  if (!validateMaxLength(name, 100)) {
    return res.status(400).json({
      success: false,
      message: "Nome muito longo.",
    });
  }

  if (!validateMaxLength(phone, 30)) {
    return res.status(400).json({
      success: false,
      message: "Telefone muito longo.",
    });
  }

  if (!validateMaxLength(message, 2000)) {
    return res.status(400).json({
      success: false,
      message: "Mensagem muito longa.",
    });
  }

  if (!validateMaxLength(vaga, 250)) {
    return res.status(400).json({
      success: false,
      message: "Vaga inválida.",
    });
  }

  // Log sem dados pessoais (LGPD): nome, e-mail e IP não são registrados.
  console.log("Novo currículo recebido:", {
    sizeKb: Math.round(file.size / 1024),
    date: new Date().toISOString(),
  });

  // Para o log do suporte (sem nome, e-mail ou telefone do candidato).
  const detalhesLog = [
    ["Vaga", vaga || "Envio geral (sem vaga específica)"],
    ["Arquivo", `${file.mimetype}, ${Math.round(file.size / 1024)} KB`],
  ];

  try {
    await sendWorkWithUsMail({
      nome: name,
      email,
      telefone: phone,
      assunto: subject,
      vaga,
      mensagem: message,
      file,
    });
  } catch (error) {
    notificarSuporte({
      sucesso: false,
      titulo: "Falha no envio de currículo",
      detalhes: [
        ...detalhesLog,
        ["O que aconteceu", "O candidato viu uma mensagem de erro e o currículo NÃO chegou ao RH."],
      ],
      erro: error,
    });
    throw error;
  }

  notificarSuporte({
    sucesso: true,
    titulo: "Currículo enviado",
    detalhes: [...detalhesLog, ["Destino", "Currículo entregue ao e-mail do RH."]],
  });

  return res.status(200).json({
    success: true,
    message: "Currículo enviado com sucesso.",
  });
};

const handleCommunicationChannel = async (req, res) => {
  const identification = sanitize(req.body.identification);
  const workUnit = sanitize(req.body.workUnit);
  const complaintType = sanitize(req.body.complaintType);
  const occurrenceFrequency = sanitize(req.body.occurrenceFrequency);
  const hasWitnesses = sanitize(req.body.hasWitnesses);
  const message = sanitize(req.body.message);

  if (!workUnit || !complaintType || !occurrenceFrequency || !hasWitnesses || !message) {
    return res.status(400).json({
      success: false,
      message: "Preencha todos os campos obrigatórios.",
    });
  }

  if (!allowedWorkUnits.includes(workUnit)) {
    return res.status(400).json({
      success: false,
      message: "Unidade inválida.",
    });
  }

  if (!allowedComplaintTypes.includes(complaintType)) {
    return res.status(400).json({
      success: false,
      message: "Tipo de denúncia inválido.",
    });
  }

  if (!allowedOccurrenceFrequencies.includes(occurrenceFrequency)) {
    return res.status(400).json({
      success: false,
      message: "Frequência de ocorrência inválida.",
    });
  }

  if (!allowedWitnesses.includes(hasWitnesses)) {
    return res.status(400).json({
      success: false,
      message: "Opção de testemunhas inválida.",
    });
  }

  if (!validateMaxLength(identification, 100)) {
    return res.status(400).json({
      success: false,
      message: "Identificação muito longa.",
    });
  }

  if (!validateMaxLength(message, 3000)) {
    return res.status(400).json({
      success: false,
      message: "Descrição muito longa.",
    });
  }

  // Canal de denúncia precisa preservar o anonimato: não registrar IP,
  // identificação, unidade nem tipo — apenas que houve um envio.
  console.log("Nova denúncia recebida:", {
    date: new Date().toISOString(),
  });

  await sendCommunicationChannelMail({
    identificacao: identification,
    unidade: workUnit,
    tipoDenuncia: complaintType,
    frequenciaOcorrencia: occurrenceFrequency,
    testemunhas: hasWitnesses,
    mensagem: message,
  });

  // A denúncia já foi entregue; se só o aviso falhar, não devolver erro
  // ao usuário (evita reenvios duplicados).
  try {
    await sendCommunicationChannelNotificationMail();
  } catch (error) {
    console.error("Falha ao enviar notificação de denúncia:", error.message);
  }

  return res.status(200).json({
    success: true,
    message: "Comunicação enviada com sucesso.",
  });
};