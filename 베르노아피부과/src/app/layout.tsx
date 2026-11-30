import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import { VERNOA_CONTENT } from "@/data/siteContent";
import SiteShell from "@/components/SiteShell";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: VERNOA_CONTENT.meta.title,
  description: VERNOA_CONTENT.meta.description,
};

const clinicJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: VERNOA_CONTENT.brand.nameKr,
  alternateName: VERNOA_CONTENT.brand.fullEn,
  description: VERNOA_CONTENT.meta.description,
  medicalSpecialty: "Dermatology",
  telephone: VERNOA_CONTENT.brand.phone,
  email: VERNOA_CONTENT.brand.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: VERNOA_CONTENT.brand.address,
    addressLocality: "Gangnam-gu",
    addressRegion: "Seoul",
    addressCountry: "KR",
  },
  openingHours: [
    "Mo,We,Fr 10:00-19:00",
    "Tu,Th 10:00-20:30",
    "Sa 10:00-15:00",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={cormorant.variable}>
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd) }}
        />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
