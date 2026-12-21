import { useEffect, useRef, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Check,
  Upload,
  FileText,
  BriefcaseBusiness,
  X,
} from "lucide-react";
import PageHero from "@/components/site/PageHero";
import VagasSecao from "@/components/site/VagasSecao";
import type { VagaCardDados } from "@/components/site/VagaCard";
import ceresMatriz from "@/assets/ceres-matriz.jpg?responsive";
import ipirangaWhats from "@/assets/IpirangaWhats.jpg";
import carretaoWhats from "@/assets/CarretaoWhats.jpg";
import lojaCarretaoWhats from "@/assets/LojaCarretaoWhats.jpg";
import carretao2Whats from "@/assets/Carretao2Whats.jpg";
import lojaCarretao2Whats from "@/assets/lojaCarretao2Whats.jpg";
import dragaoWhats from "@/assets/DragaoWhats.jpg";
import ravanelloWhats from "@/assets/PostoRavanelloWhats.jpg";
import hotel10Whats from "@/assets/Hotel10Whats.jpg";
import ouroVerdeWhats from "@/assets/OuroVerdeWhats.jpg";
import motorOilWhats from "@/assets/MotorOilWhats.jpg";
import camilly from "@/assets/Camilly.jpeg";
import gislaine from "@/assets/Gislaine.jpeg";
import juliano from "@/assets/Juliano.jpeg";
import mariaLuyza from "@/assets/Maria.jpeg";
import renata from "@/assets/Renata.jpeg";
import marcio from "@/assets/Marcio.jpeg";
import daniel from "@/assets/Daniel.jpeg";
import daniel2 from "@/assets/Daniel2.jpg";
import marcia from "@/assets/Marcia.jpg";
import { toast } from "@/hooks/use-toast";
import { ASSUNTOS, type Assunto } from "@/lib/contato";
import AnimatedStat from "@/components/site/AnimatedStat";

const baseUnits = [
  { name: "Posto Ipiranga", whatsapp: "(42) 92001-9689" },
  { name: "Posto Carretão", whatsapp: "(42) 3135-5555" },
  { name: "Posto Dragão", whatsapp: "(42) 9868-3268" },
  { name: "Posto Ravanello", whatsapp: "(42) 3122-9704" },
  { name: "Posto Carretão 2", whatsapp: "(47) 3653-1959" },
  { name: "Posto Costa Brava", whatsapp: "(41) 3122-6320" },
  { name: "Estação Café Ipiranga", whatsapp: "(42) 92001-9689" },
  { name: "Estação Café Carretão", whatsapp: "(42) 8883-4921" },
  { name: "Estação Café Dragão", whatsapp: "(42) 9868-3268" },
  { name: "Estação Café Ravanello", whatsapp: "(42) 35122-9704" },
  { name: "Estação Café Carretão 2", whatsapp: "(47) 9728-0172" },
  { name: "Estação Café Costa Brava", whatsapp: "(41) 3122-6320" },
  { name: "Motor Oil", whatsapp: "(42) 3135-7051" },
  { name: "Hotel 10", whatsapp: "(42) 3521-1010" },
  { name: "TRR Ceres Matriz", whatsapp: "(42) 3135-4500" },
  { name: "TRR Ceres Coronel Vivida", whatsapp: "(42) 3135-4500" },
  { name: "TRR Ceres Bom Jesus", whatsapp: "(42) 3135-4500" },
];

type PhotoSource = string | { default: string };

const photoSrc = (photo?: PhotoSource) =>
  typeof photo === "string" ? photo : photo?.default;

type UnitContact = {
  label: string;
  whatsapp: string;
  photo?: PhotoSource;
};

type ContactUnit = {
  name: string;
  photo: PhotoSource;
  contacts: UnitContact[];
};

// WhatsApp: 55 + DDD + número, apenas dígitos.
const unitDetails: Record<
  string,
  {
    label?: string;
    photo: string;
    whatsapp?: string;
    contacts?: UnitContact[];
  }
> = {
  "Posto Ipiranga": {
    photo: ipirangaWhats,
    whatsapp: "5542920019689",
    label: "Posto Ipiranga",
  },
  "Posto Carretão": {
    photo: carretaoWhats,
    whatsapp: "554231355555",
    label: "Posto Carretão",
  },
  "Posto Dragão": {
    photo: dragaoWhats,
    whatsapp: "554298683268",
    label: "Posto Dragão",
  },
  "Posto Ravanello": {
    photo: ravanelloWhats,
    whatsapp: "554231229704",
    label: "Posto Ravanello",
  },
  "Posto Carretão 2": {
    photo: carretao2Whats,
    whatsapp: "554736531959",
    label: "Posto Carretão 2",
  },
  "Posto Costa Brava": {
    photo: ravanelloWhats,
    whatsapp: "554131226320",
    label: "Posto Costa Brava",
  },
  "Estação Café Ipiranga": {
    photo: ipirangaWhats,
    whatsapp: "5542920019689",
    label: "Estação Café Ipiranga",
  },
  "Estação Café Carretão": {
    photo: lojaCarretaoWhats,
    whatsapp: "554288834921",
    label: "Estação Café Carretão",
  },
  "Estação Café Dragão": {
    photo: dragaoWhats,
    whatsapp: "554298683268",
    label: "Estação Café Dragão",
  },
  "Estação Café Ravanello": {
    photo: ravanelloWhats,
    whatsapp: "5542351229704",
    label: "Estação Café Ravanello",
  },
  "Estação Café Carretão 2": {
    photo: lojaCarretao2Whats,
    whatsapp: "554797280172",
    label: "Estação Café Carretão 2",
  },
  "Estação Café Costa Brava": {
    photo: ravanelloWhats,
    whatsapp: "554131226320",
    label: "Estação Café Costa Brava",
  },
  "Motor Oil": { photo: motorOilWhats, whatsapp: "554231357051", label: "Motor Oil" },
  "Hotel 10": {
    photo: hotel10Whats,
    contacts: [
      {
        label: "Hotel 10",
        whatsapp: "554235211010",
      },
      {
        label: "Centro de Eventos",
        whatsapp: "554298580103",
        photo: ouroVerdeWhats,
      },
    ],
  },
  "TRR Ceres Matriz": {
    photo: juliano,
    contacts: [
      {
        label: "Juliano",
        whatsapp: "554288704071",
        photo: juliano,
      },
      {
        label: "Renata",
        whatsapp: "554288012960",
        photo: renata,
      },
      {
        label: "Maria Luyza",
        whatsapp: "554284080168",
        photo: mariaLuyza,
      },
      {
        label: "Gislaine",
        whatsapp: "554288868351",
        photo: gislaine,
      },
      {
        label: "Camilly",
        whatsapp: "554699410342",
        photo: camilly,
      },
      {
        label: "Marcia - Recepção",
        whatsapp: "554231354500",
        photo: marcia,
      },
    ],
  },
  "TRR Ceres Coronel Vivida": { photo: marcio, whatsapp: "554288533302", label: "Marcio" },
  "TRR Ceres Bom Jesus": {
    photo: daniel,
    contacts: [
      {
        label: "Daniel - Número 1",
        whatsapp: "554288212001",
        photo: daniel,
      },
      {
        label: "Daniel - Número 2",
        whatsapp: "554299217298",
        photo: daniel2,
      },
    ],
  },
};

const units: ContactUnit[] = baseUnits.map((unit) => {
  const details = unitDetails[unit.name];

  return {
    name: unit.name,
    photo: details?.photo ?? "",
    contacts: details?.contacts ?? [
      {
        label: details?.label || "Atendimento",
        whatsapp: details?.whatsapp || unit.whatsapp,
      },
    ],
  };
});

const getWhatsAppUrl = (number: string, unitName: string) => {
  const digits = number.replace(/\D/g, "");

  // Evita criar links com números incompletos ou sem o código do Brasil.
  if (!/^55\d{10,11}$/.test(digits)) return undefined;

  const message = encodeURIComponent(
    `Olá! Gostaria de falar com a unidade ${unitName}.`,
  );

  return `https://wa.me/${digits}?text=${message}`;
};

// Formata 55DDDNUMERO para exibição: (DDD) NUMERO-XXXX.
const formatWhatsApp = (number: string) => {
  const digits = number.replace(/\D/g, "");
  const local = digits.startsWith("55") ? digits.slice(2) : digits;

  if (local.length === 10)
    return `(${local.slice(0, 2)}) ${local.slice(2, 6)}-${local.slice(6)}`;
  if (local.length === 11)
    return `(${local.slice(0, 2)}) ${local.slice(2, 7)}-${local.slice(7)}`;

  return number;
};

const workUnits = [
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

const CONTACT_ENDPOINT = "/api/contact";

// Vagas cadastradas no Portal de Vagas (backend: routes/vagasRoutes.js).
const VAGAS_ENDPOINT = "/api/vagas";

type VagaSite = VagaCardDados & { id: number };

const useVagasAbertas = () => {
  const [vagas, setVagas] = useState<VagaSite[]>([]);

  useEffect(() => {
    const controle = new AbortController();
    fetch(VAGAS_ENDPOINT, { signal: controle.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((dados) => {
        if (Array.isArray(dados?.vagas)) setVagas(dados.vagas);
      })
      // Sem vagas (ou sem banco configurado) a seção apenas não aparece.
      .catch(() => {});
    return () => controle.abort();
  }, []);

  return vagas;
};

// Lê ?assunto=...&unidade=... (links de outras páginas, ver lib/contato.ts).
// Valores fora das listas são ignorados.
const readPreset = (params: URLSearchParams) => {
  const assunto = params.get("assunto") ?? "";
  const unidade = params.get("unidade") ?? "";
  const subject = (ASSUNTOS as readonly string[]).includes(assunto) ? (assunto as Assunto) : "";
  const unit =
    subject === "Contato" && units.some((u) => u.name === unidade) ? unidade : "";
  return { subject, unit };
};

const Contato = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const formSectionRef = useRef<HTMLDivElement>(null);
  const subjectRef = useRef<HTMLSelectElement>(null);

  const [sent, setSent] = useState(false);
  const [subject, setSubject] = useState<string>(() => readPreset(searchParams).subject);
  const [fileName, setFileName] = useState("");
  const [selectedUnit, setSelectedUnit] = useState<string>(() => readPreset(searchParams).unit);
  // "Nome da vaga — Unidade", quando a pessoa clica em "Candidatar-se" no carrossel.
  const [vagaEscolhida, setVagaEscolhida] = useState("");
  const vagas = useVagasAbertas();

  // Ao chegar por um link com assunto, aplica a seleção e leva direto ao formulário.
  useEffect(() => {
    const preset = readPreset(searchParams);
    if (!preset.subject) return;

    setSubject(preset.subject);
    setSelectedUnit(preset.unit);
    setFileName("");
    setVagaEscolhida("");

    const frame = requestAnimationFrame(() => {
      formSectionRef.current?.scrollIntoView({ block: "start" });
      subjectRef.current?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [location.key, searchParams]);

  const isWorkWithUs = subject === "Trabalhe Conosco";
  const isCommunicationChannel = subject === "Canal de Comunicação";
  const isUnitContact = subject === "Contato";
  const unitSelected = units.find((unit) => unit.name === selectedUnit);

  // "Candidatar-se": abre o Trabalhe Conosco já com a vaga indicada.
  const candidatar = (vaga: VagaCardDados) => {
    setSubject("Trabalhe Conosco");
    setSelectedUnit("");
    setFileName("");
    setVagaEscolhida(`${vaga.titulo} — ${vaga.unidade}`);
    requestAnimationFrame(() => {
      formSectionRef.current?.scrollIntoView({ block: "start" });
      subjectRef.current?.focus({ preventScroll: true });
    });
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isUnitContact || sent) return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        // O backend sempre responde JSON com { message } explicando o motivo
        // (arquivo grande demais, tipo inválido, campo faltando...).
        const data = await res.json().catch(() => null);
        throw new Error(data?.message || "Tente novamente mais tarde.");
      }

      setSent(true);

      toast({
        title: "Mensagem enviada",
        description: "Mensagem recebida e sob análise.",
      });

      form.reset();
      setSubject("");
      setSelectedUnit("");
      setFileName("");
      setVagaEscolhida("");

      setTimeout(() => setSent(false), 4000);
    } catch (err) {
      toast({
        title: "Erro ao enviar",
        // TypeError = falha de rede do fetch (mensagem em inglês): usa o texto padrão.
        description:
          err instanceof Error && !(err instanceof TypeError)
            ? err.message
            : "Tente novamente mais tarde.",
        variant: "destructive",
      });
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Contato"
        title={
          <>
            Estamos perto. <br className="hidden md:inline" />Vamos conversar?
          </>
        }
        description="Fale com a unidade certa do grupo ou nos envie uma mensagem geral. Atendemos com a mesma agilidade desde 1972."
        image={ceresMatriz}
        footer={
          <>
            <div className="mb-12 flex items-center gap-4">
              <div className="h-px w-12 bg-brand" />
              <span className="eyebrow text-brand">Em números</span>
            </div>

            <div className="grid grid-cols-2 gap-10 lg:grid-cols-4 lg:gap-16">
              <AnimatedStat end={16} label="unidades para te atender" light />
              <AnimatedStat end={5} pad={2} suffix="min" label="de tempo médio de resposta" light />
              <AnimatedStat end={5} pad={2} label="canais de atendimento" light />
              <AnimatedStat
                label="desde"
                end={1972}
                milhar={false}
                light
              />
            </div>
          </>
        }
      />

      {vagas.length > 0 && (
        <section id="vagas" className="py-28 lg:py-40 bg-surface-elevated scroll-mt-28">
          <div className="container-edge">
            <VagasSecao
              vagas={vagas}
              acao={(vaga) => (
                <button
                  type="button"
                  onClick={() => candidatar(vaga)}
                  aria-label={`Candidatar-se à vaga ${vaga.titulo}, ${vaga.unidade}`}
                  className="inline-flex w-full items-center justify-center gap-2 px-7 py-4 border border-brand text-brand transition-colors duration-300 hover:bg-brand hover:text-brand-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                >
                  Candidatar-se <ArrowUpRight size={14} />
                </button>
              )}
            />
          </div>
        </section>
      )}

      <section className="py-28 lg:py-40 bg-background">
        <div className="container-edge grid lg:grid-cols-12 gap-12">
          <div ref={formSectionRef} id="formulario" className="lg:col-span-7 scroll-mt-28">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-brand" />
              <span className="eyebrow text-brand">Envie uma mensagem</span>
            </div>

            <h2 className="heading-section mb-10">
              Como podemos servir você?
            </h2>

            <form onSubmit={onSubmit} className="space-y-8">
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
              />

              <div>
                <label
                  htmlFor="contact-subject"
                  className="eyebrow text-foreground/50 mb-3 block"
                >
                  Assunto *
                </label>

                <select
                  ref={subjectRef}
                  id="contact-subject"
                  name="subject"
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    setFileName("");
                    setSelectedUnit("");
                    setVagaEscolhida("");
                  }}
                  className="w-full bg-transparent border-b border-foreground/30 py-3 px-0 font-body text-lg focus:outline-none focus:border-brand transition-colors"
                  required
                >
                  <option value="">Selecione…</option>
                  <option value="Contato">Contato</option>
                  <option value="Canal de Comunicação">
                    Canal de Comunicação
                  </option>
                  <option value="Trabalhe Conosco">Trabalhe Conosco</option>
                </select>
              </div>

              {isUnitContact && (
                <div className="space-y-8">
                  <div>
                    <label
                      htmlFor="contact-unit"
                      className="eyebrow text-foreground/50 mb-3 block"
                    >
                      Unidade *
                    </label>

                    <select
                      id="contact-unit"
                      name="contactUnit"
                      value={selectedUnit}
                      onChange={(e) => setSelectedUnit(e.target.value)}
                      className="w-full bg-transparent border-b border-foreground/30 py-3 px-0 font-body text-lg focus:outline-none focus:border-brand transition-colors"
                      required
                    >
                      <option value="">Selecione a unidade…</option>
                      {units.map((unit) => (
                        <option key={unit.name} value={unit.name}>
                          {unit.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {unitSelected && (
                    <section
                      aria-label={`Contatos de ${unitSelected.name}`}
                      className="space-y-6 min-w-0"
                    >
                      <h3 className="font-display font-bold text-2xl break-words">
                        {unitSelected.name}
                      </h3>

                      <div className="flex flex-wrap items-start justify-center gap-x-6 gap-y-10">
                        {unitSelected.contacts
                          .filter((contact) => contact.whatsapp)
                          .map((contact, index) => {
                            const whatsappUrl = getWhatsAppUrl(
                              contact.whatsapp,
                              unitSelected.name,
                            );
                            const photo =
                              photoSrc(contact.photo) ||
                              photoSrc(unitSelected.photo);
                            return (
                              <div
                                key={`${unitSelected.name}-${index}`}
                                className="flex w-44 max-w-52 grow flex-col items-center gap-3 text-center"
                              >
                                {photo ? (
                                  <img
                                    src={photo}
                                    alt={contact.label}
                                    className="size-32 rounded-full object-cover"
                                  />
                                ) : (
                                  <div className="flex size-32 items-center justify-center rounded-full bg-foreground/10">
                                    <Phone
                                      size={28}
                                      className="text-foreground/40"
                                      aria-hidden="true"
                                    />
                                  </div>
                                )}

                                <div className="min-w-0">
                                  <div className="font-display font-bold text-lg break-words">
                                    {contact.label}
                                  </div>

                                  {whatsappUrl ? (
                                    <a
                                      href={whatsappUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      aria-label={`Abrir WhatsApp de ${contact.label}, ${unitSelected.name}, em outra guia`}
                                      title={`WhatsApp — ${contact.label}`}
                                      className="inline-flex items-center gap-2.5 font-bold text-foreground transition-colors hover:text-[#25D366] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                                    >
                                      <span
                                        aria-hidden="true"
                                        className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white"
                                      >
                                        <WhatsAppIcon size={14} />
                                      </span>
                                      <span className="break-all">
                                        {formatWhatsApp(contact.whatsapp)}
                                      </span>
                                    </a>
                                  ) : (
                                    <span className="text-sm text-foreground/60 break-all">
                                      {formatWhatsApp(contact.whatsapp)}
                                    </span>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                      </div>
                    </section>
                  )}
                </div>
              )}

              {isWorkWithUs && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  {vagaEscolhida && (
                    <div className="flex items-start gap-4 border border-brand/40 bg-brand/5 p-5">
                      <BriefcaseBusiness size={18} className="mt-1 shrink-0 text-brand" aria-hidden="true" />
                      <div className="min-w-0 flex-1">
                        <div className="eyebrow text-foreground/50 mb-1">Candidatura para a vaga</div>
                        <div className="font-bold text-lg break-words">{vagaEscolhida}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setVagaEscolhida("")}
                        aria-label="Enviar sem indicar uma vaga"
                        title="Enviar sem indicar uma vaga"
                        className="p-1 text-foreground/50 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                      >
                        <X size={18} />
                      </button>
                      <input type="hidden" name="vaga" value={vagaEscolhida} />
                    </div>
                  )}

                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <Field label="Nome Completo" name="name" required />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <Field label="E-mail" name="email" type="email" required />
                    <Field label="Telefone" name="phone" />
                  </div>

                  <FileUpload fileName={fileName} setFileName={setFileName} />

                  <Textarea
                    label="Mensagem"
                    name="message"
                    rows={5}
                    required
                    placeholder="Conte um pouco sobre você, sua experiência ou área de interesse."
                  />

                  <SubmitButton sent={sent} label="Enviar currículo" />
                </div>
              )}

              {isCommunicationChannel && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <Field
                    label="Deseja se identificar? Não obrigatório"
                    name="identification"
                    placeholder="Você pode informar seu nome, se desejar."
                  />

                  <SelectField
                    label="Em qual unidade trabalha?"
                    name="workUnit"
                    required
                    options={workUnits}
                  />

                  <RadioGroup
                    label="Qual tipo de denúncia?"
                    name="complaintType"
                    required
                    options={[
                      "Conduta inadequada",
                      "Assédio ou discriminação",
                      "Irregularidade, fraude ou descumprimento de normas",
                    ]}
                  />

                  <RadioGroup
                    label="Foi a primeira vez desta ocorrência ou isso ocorre de forma contínua?"
                    name="occurrenceFrequency"
                    required
                    options={[
                      "Foi a primeira vez",
                      "Ocorre de forma contínua",
                      "Não tenho certeza",
                    ]}
                  />

                  <RadioGroup
                    label="Existiram testemunhas?"
                    name="hasWitnesses"
                    required
                    options={["Sim", "Não"]}
                  />

                  <Textarea
                    label="Descreva aqui com detalhes o ocorrido. Indique nomes dos envolvidos e tudo que julgar importante para sua denúncia."
                    name="message"
                    rows={7}
                    required
                    placeholder="Descreva o ocorrido com o máximo de detalhes possível."
                  />

                  <SubmitButton sent={sent} label="Enviar comunicação" />
                </div>
              )}
            </form>
          </div>

          <aside className="lg:col-span-4 lg:col-start-9 bg-carbon text-carbon-foreground p-8 sm:p-10 self-start">
            <div className="eyebrow text-brand mb-6">Contato direto</div>

            <ul className="space-y-5 mb-10">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 text-brand shrink-0" />
                <div>
                  <div className="text-sm text-background/60">Sede</div>
                  <div>
                    R. Industrial Francisco Fernandes Luís, 685 - São Joaquim,
                    União da Vitória - PR, 84605-168
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-1 text-brand shrink-0" />
                <div>
                  <div className="text-sm text-background/60">Central</div>
                  <div>(42) 3135-4500</div>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-1 text-brand shrink-0" />
                <div>
                  <div className="text-sm text-background/60">E-mail</div>
                  <div>recrutamento@gruporavanello.com.br</div>
                </div>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
};

const WhatsAppIcon = ({ size = 24 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M20.52 3.48A11.91 11.91 0 0 0 12.04 0C5.43 0 .05 5.38.05 11.99c0 2.11.55 4.17 1.6 5.99L0 24l6.16-1.62a11.97 11.97 0 0 0 5.88 1.5h.01C18.66 23.88 24 18.5 24 11.89c0-3.2-1.24-6.2-3.48-8.41ZM12.05 21.86a9.93 9.93 0 0 1-5.06-1.39l-.36-.21-3.66.96.98-3.57-.24-.37a9.9 9.9 0 0 1-1.52-5.29c0-5.49 4.47-9.96 9.96-9.96a9.9 9.9 0 0 1 7.04 2.92 9.9 9.9 0 0 1 2.91 7.04c0 5.49-4.47 9.96-10.05 9.87Zm5.46-7.45c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.48.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
  </svg>
);

const Field = ({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) => (
  <div>
    <label htmlFor={`contact-${name}`} className="eyebrow text-foreground/50 mb-3 block">
      {label}
      {required && " *"}
    </label>

    <input
      id={`contact-${name}`}
      type={type}
      name={name}
      required={required}
      placeholder={placeholder}
      className="w-full bg-transparent border-b border-foreground/30 py-3 px-0 font-body text-lg placeholder:text-foreground/30 focus:outline-none focus:border-brand transition-colors"
    />
  </div>
);

const SelectField = ({
  label,
  name,
  options,
  required,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
}) => (
  <div>
    <label htmlFor={`contact-${name}`} className="eyebrow text-foreground/50 mb-3 block">
      {label}
      {required && " *"}
    </label>

    <select
      id={`contact-${name}`}
      name={name}
      required={required}
      className="w-full bg-transparent border-b border-foreground/30 py-3 px-0 font-body text-lg focus:outline-none focus:border-brand transition-colors"
    >
      <option value="">Selecione…</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  </div>
);

const RadioGroup = ({
  label,
  name,
  options,
  required,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
}) => (
  <fieldset>
    <legend className="eyebrow text-foreground/50 mb-4 block">
      {label}
      {required && " *"}
    </legend>

    <div className="grid sm:grid-cols-2 gap-3">
      {options.map((option) => (
        <label
          key={option}
          className="group flex items-center gap-3 border border-foreground/15 px-4 py-4 cursor-pointer hover:border-brand transition-colors"
        >
          <input
            type="radio"
            name={name}
            value={option}
            required={required}
            className="size-4 accent-brand"
          />

          <span className="text-sm sm:text-base text-foreground/75 group-hover:text-foreground transition-colors">
            {option}
          </span>
        </label>
      ))}
    </div>
  </fieldset>
);

const Textarea = ({
  label,
  name,
  rows = 5,
  required,
  placeholder,
}: {
  label: string;
  name: string;
  rows?: number;
  required?: boolean;
  placeholder?: string;
}) => (
  <div>
    <label htmlFor={`contact-${name}`} className="eyebrow text-foreground/50 mb-3 block">
      {label}
      {required && " *"}
    </label>

    <textarea
      id={`contact-${name}`}
      name={name}
      rows={rows}
      required={required}
      placeholder={placeholder}
      className="w-full bg-transparent border-b border-foreground/30 py-3 px-0 font-body text-lg placeholder:text-foreground/30 focus:outline-none focus:border-brand transition-colors resize-none"
    />
  </div>
);

const FileUpload = ({
  fileName,
  setFileName,
}: {
  fileName: string;
  setFileName: (value: string) => void;
}) => (
  <div className="space-y-3">
    <label className="eyebrow text-foreground/50 block">Currículo *</label>

    <label className="group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border border-foreground/20 p-5 cursor-pointer hover:border-brand transition-colors">
      <div className="flex items-start gap-4 min-w-0">
        <div className="size-11 rounded-full border border-foreground/15 flex items-center justify-center shrink-0 group-hover:border-brand transition-colors">
          {fileName ? (
            <FileText size={18} className="text-brand" />
          ) : (
            <Upload size={18} className="text-brand" />
          )}
        </div>

        <div className="min-w-0">
          <div className="font-display text-lg text-foreground">
            {fileName || "Selecione seu currículo"}
          </div>
          <div className="text-sm text-foreground/50 mt-1">
            Arquivos aceitos: PDF, DOC ou DOCX até 2MB.
          </div>
        </div>
      </div>

      <span className="inline-flex items-center justify-center px-4 py-2 border border-brand text-brand text-xs uppercase tracking-wide hover:bg-brand hover:text-primary-foreground transition-colors">
        Escolher arquivo
      </span>

      <input
        type="file"
        name="curriculo"
        accept=".pdf,.doc,.docx"
        className="hidden"
        required
        onChange={(e) => {
          const file = e.target.files?.[0];
          setFileName(file ? file.name : "");
        }}
      />
    </label>
  </div>
);

const SubmitButton = ({ sent, label }: { sent: boolean; label: string }) => (
  <button
    type="submit"
    disabled={sent}
    className="
      mt-2 inline-flex items-center justify-center gap-2 
      w-full sm:w-auto px-7 py-4
      border border-brand text-brand
      hover:bg-brand hover:text-primary-foreground
      transition-all duration-300
      disabled:opacity-50 disabled:cursor-not-allowed
    "
  >
    {sent ? (
      <>
        Enviado <Check size={14} />
      </>
    ) : (
      <>
        {label} <ArrowUpRight size={14} />
      </>
    )}
  </button>
);

export default Contato;