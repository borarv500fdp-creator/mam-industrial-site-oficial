import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "M.A.M — Industrial Systems | Engenharia & Execução",
  description: "M.A.M — Montagem e Manutenção Industrial. Soluções em engenharia, montagem, manutenção, tubulações e caldeiraria.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
