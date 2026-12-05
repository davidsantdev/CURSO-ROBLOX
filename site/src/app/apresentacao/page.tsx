import type { Metadata } from "next";
import { configApresentacao } from "@/apresentacao";
import { ApresentacaoCarregador } from "@/components/apresentacao/ApresentacaoCarregador";

export const metadata: Metadata = {
  title: configApresentacao.titulo,
  // A apresentação é para mostrar ao vivo ou gravar: fica fora do Google.
  robots: { index: false, follow: false },
};

export default function PaginaApresentacao() {
  return <ApresentacaoCarregador />;
}
