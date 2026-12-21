// Links para /contato que já abrem o formulário com assunto (e unidade) escolhidos.
// Ex.: /contato?assunto=Contato&unidade=Hotel+10

export const ASSUNTOS = ["Contato", "Canal de Comunicação", "Trabalhe Conosco"] as const;

export type Assunto = (typeof ASSUNTOS)[number];

export const linkContato = (assunto: Assunto, unidade?: string) => {
  const params = new URLSearchParams({ assunto });
  if (unidade) params.set("unidade", unidade);
  return `/contato?${params.toString()}`;
};
