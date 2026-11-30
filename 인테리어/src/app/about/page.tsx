import type { Metadata } from "next";
import AboutView from "@/components/about/AboutView";

export const metadata: Metadata = {
  title: "ABOUT | 스튜디오 테르온 (Studio TERON)",
  description: "스튜디오 테르온의 3대 설계 원칙, 디렉터 2인 소개, 성수동 자재 쇼룸 안내.",
};

export default function AboutPage() {
  return <AboutView />;
}
