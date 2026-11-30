import type { Metadata } from "next";
import { Inter } from "next/font/google";
import SiteShell from "@/components/SiteShell";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "세무법인 선규 | SEONGYU Tax Partners — 원칙 위의 절세, 기업의 내일을 설계하는 세무 파트너",
  description:
    "스타트업·법인 기장부터 법인세·종소세 신고, 상속·증여·양도세, 경정청구, 세무조사 대응까지 전문 파트너 세무사 3인이 직접 검토하고 자문합니다.",
  openGraph: {
    title: "세무법인 선규 | SEONGYU Tax Partners",
    description:
      "원칙 위의 절세, 기업의 내일을 설계하는 세무 파트너. 파트너 세무사 직접 검수 B2B & 자산가 전문 세무법인.",
    type: "website",
    locale: "ko_KR",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: "세무법인 선규 (SEONGYU Tax Partners)",
  description:
    "스타트업·법인 기장, 법인세·종합소득세 신고, 상속·증여·양도소득세, 경정청구, 세무조사 대응 전문 세무법인",
  telephone: "02-0000-3300",
  email: "advisory@seongyutax.example",
  address: {
    "@type": "PostalAddress",
    streetAddress: "서초중앙로 000, 선규빌딩 7층",
    addressLocality: "서초구",
    addressRegion: "서울특별시",
    addressCountry: "KR",
  },
  openingHours: "Mo-Fr 09:00-18:00",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={inter.variable}>
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
