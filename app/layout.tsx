import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "M.A.M — Montagem e Manutenção Industrial",
  description: "Engenharia de força. Precisão absoluta. Montagem, caldeiraria, tubulação e manutenção industrial.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
