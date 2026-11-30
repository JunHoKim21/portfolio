import type { Metadata } from "next";
import JournalFaqClient from "@/components/journal/JournalFaqClient";

export const metadata: Metadata = {
  title: "JOURNAL & FAQ | 스튜디오 테르온 (Studio TERON)",
  description: "마감재 선택법, 단열·조명 설계 칼럼 및 인테리어 공사 자주 묻는 질문 8문답.",
};

export default function JournalPage() {
  return (
    <main>
      <section className="subpage-header">
        <div className="container-wide">
          <span className="en-kicker">04 · JOURNAL & FAQ</span>
          <h1>공간을 깊이 이해하는 현장 기록과 답변</h1>
          <p className="subpage-lead">
            무몰딩 디테일, 기초 단열, 색온도 설계에 대한 현장 칼럼과 계약·시공·하자보증에 관한
            핵심 질문을 정리했습니다.
          </p>
        </div>
      </section>

      <JournalFaqClient />
    </main>
  );
}
