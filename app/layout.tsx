import type { Metadata, Viewport } from "next";
import "./globals.css";
import { brand } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://biolablaboratorio.com.br"),
  title: {
    default: "Biolab Laboratorio e Clinica | Diagnostico e Atendimento Humanizado",
    template: "%s | Biolab Laboratorio e Clinica"
  },
  description: "Laboratorio e clinica com atendimento humanizado, exames, especialidades medicas, agenda semanal e resultados online.",
  openGraph: {
    title: "Biolab Laboratorio e Clinica",
    description: brand.tagline,
    images: ["/biolab-logo.png"],
    type: "website",
    locale: "pt_BR"
  },
  twitter: {
    card: "summary_large_image",
    title: "Biolab Laboratorio e Clinica",
    description: brand.tagline,
    images: ["/biolab-logo.png"]
  },
  icons: {
    icon: "/biolab-logo.png"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: brand.title,
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://biolablaboratorio.com.br",
    sameAs: [brand.instagram],
    medicalSpecialty: ["ClinicalPathology", "PrimaryCare"],
    logo: "/biolab-logo.png"
  };

  return (
    <html lang="pt-BR">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        {children}
      </body>
    </html>
  );
}
