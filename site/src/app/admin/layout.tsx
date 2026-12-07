import type { Metadata } from "next";
import { MolduraPlataforma } from "@/components/plataforma/MolduraPlataforma";

export const metadata: Metadata = {
  title: { template: "%s | Admin Kriazu", default: "Admin | Kriazu" },
  robots: { index: false },
};

export default function LayoutAdmin({ children }: LayoutProps<"/admin">) {
  return <MolduraPlataforma>{children}</MolduraPlataforma>;
}
