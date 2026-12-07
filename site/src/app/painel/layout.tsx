import type { Metadata } from "next";
import { MolduraPlataforma } from "@/components/plataforma/MolduraPlataforma";

export const metadata: Metadata = {
  title: { template: "%s | Kriazu", default: "Painel | Kriazu" },
  robots: { index: false },
};

export default function LayoutPainel({ children }: LayoutProps<"/painel">) {
  return <MolduraPlataforma>{children}</MolduraPlataforma>;
}
