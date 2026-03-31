import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "bi·lab | Automatizacion empresarial de precision",
  description:
    "Ingenieria de automatizacion para empresas. Eliminamos friccion operativa, conectamos sistemas y liberamos +40 horas semanales.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  );
}
