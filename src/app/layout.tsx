import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Certia - Plataforma de Gestión de Proyectos de Construcción",
  description: "Plataforma SaaS PropTech para la gestión integral de proyectos de construcción con fideicomiso, trazabilidad y reportes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col font-poppins">{children}</body>
    </html>
  );
}
