import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "베르노아 피부과의원 | VERNOA Dermatology — 과하지 않은 진단, 오래 머무는 피부의 균형",
  description:
    "피부과 전문의 2인의 1:1 정밀 진단, 1인 프라이빗 룸 12실, 정품·정량 투명 공개. 리프팅·색소·스킨부스터·여드름 흉터 특화 피부과.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
