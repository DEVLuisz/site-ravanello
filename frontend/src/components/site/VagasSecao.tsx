// ATENÇÃO: este arquivo existe igual em dois lugares:
//   - site:   frontend/src/components/site/VagasSecao.tsx
//   - portal: web/src/components/VagasSecao.tsx
// É o conteúdo da seção "Vagas abertas" do /contato (título + carrossel).
// Ao mudar um, copie para o outro.
import type { ReactNode } from "react";
import VagasCarrossel from "./VagasCarrossel";
import type { VagaCardDados } from "./VagaCard";

type Item = VagaCardDados & { id: number | string };

type Props = {
  vagas: Item[];
  acao?: (vaga: Item) => ReactNode;
};

const VagasSecao = ({ vagas, acao }: Props) => (
  <>
    <div className="mb-14 max-w-3xl">
      <div className="flex items-center gap-4 mb-6">
        <div className="h-px w-12 bg-brand" />
        <span className="eyebrow text-brand">Trabalhe conosco</span>
      </div>
      <h2 className="heading-section">Vagas abertas</h2>
      <p className="mt-6 text-lg leading-relaxed text-foreground/70">
        Confira as oportunidades nas unidades do grupo e envie seu currículo para a vaga que combina
        com você.
      </p>
    </div>

    <VagasCarrossel vagas={vagas} acao={acao} />
  </>
);

export default VagasSecao;
