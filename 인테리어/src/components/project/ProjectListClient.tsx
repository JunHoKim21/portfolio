"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { siteContent } from "@/data/siteContent";

type SearchField = "all" | "title" | "excerpt";

export default function ProjectListClient() {
  const [page, setPage] = useState(1);
  const [searchOpen, setSearchOpen] = useState(false);
  const [field, setField] = useState<SearchField>("all");
  const [draftQuery, setDraftQuery] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");

  const perPage = siteContent.projectsPage.perPage;

  const filteredItems = useMemo(() => {
    const q = appliedQuery.trim().toLowerCase();
    if (!q) return siteContent.projectsPage.items;
    return siteContent.projectsPage.items.filter((item) => {
      if (field === "title") return item.title.toLowerCase().includes(q);
      if (field === "excerpt") return item.excerpt.toLowerCase().includes(q);
      return (
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q)
      );
    });
  }, [appliedQuery, field]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / perPage));
  const safePage = Math.min(page, totalPages);
  const visibleItems = filteredItems.slice(
    (safePage - 1) * perPage,
    safePage * perPage
  );

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAppliedQuery(draftQuery);
    setPage(1);
    setSearchOpen(false);
  };

  return (
    <main>
      <section className="m2 sub-title" data-header="light">
        <div className="sec-title">
          <h3 data-title={siteContent.projectsPage.watermarkTitle}>
            {siteContent.projectsPage.watermarkTitle}
          </h3>
          <p>{siteContent.projectsPage.subtitle}</p>
        </div>
      </section>

      <div id="bo_list" data-header="light">
        <div className="bo-top-wrap">
          <div className="list-total">
            Total <strong>{filteredItems.length}</strong>{" "}
            <span className="total-page">
              [ <strong>{safePage}</strong> / {totalPages} Page]
            </span>
            {appliedQuery && (
              <button
                type="button"
                onClick={() => {
                  setAppliedQuery("");
                  setDraftQuery("");
                  setPage(1);
                }}
                style={{
                  marginLeft: "10px",
                  fontSize: "12px",
                  border: "1px solid #ccc",
                  background: "#fff",
                  padding: "2px 8px",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                &ldquo;{appliedQuery}&rdquo; 초기화
              </button>
            )}
          </div>

          <div className="board-btn">
            <button
              type="button"
              id="btn-search"
              className="btn-bo-search"
              title="게시판 검색"
              aria-label="게시판 검색"
              onClick={() => setSearchOpen(true)}
            >
              검색
            </button>
          </div>
        </div>

        {visibleItems.length === 0 ? (
          <div
            style={{
              padding: "5rem 1rem",
              textAlign: "center",
              color: "#6a6a6a",
            }}
          >
            검색 결과가 없습니다.
          </div>
        ) : (
          <ul className="gallery-list">
            {visibleItems.map((item) => (
              <li key={item.id}>
                <Link href={`/project/${item.id}`}>
                  {item.isNotice && (
                    <div className="gallery-icon-pack">
                      <span className="list-icon icon-notice">Notice</span>
                    </div>
                  )}
                  <span className="gallery-list-img">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="gallery-img-content"
                    />
                  </span>
                  <span className="gallery-list-content">
                    <span className="gallery-list-title">{item.title}</span>
                    <p className="list-desc">{item.excerpt}</p>
                    <span className="gallery-list-content-etc">
                      <span className="list-writer">{item.writer}</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        <nav className="pg_wrap" aria-label="페이지 이동">
          <span className="pg">
            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
              (num) =>
                num === safePage ? (
                  <strong key={num} className="pg_current">
                    {num}
                  </strong>
                ) : (
                  <button
                    key={num}
                    type="button"
                    className="pg_page"
                    onClick={() => {
                      setPage(num);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    {num}
                  </button>
                )
            )}
          </span>
        </nav>

        {searchOpen && (
          <div className="bo-sch-wrap" role="dialog" aria-modal="true">
            <div
              className="bo-sch-bg"
              onClick={() => setSearchOpen(false)}
              aria-hidden="true"
            />
            <button
              type="button"
              className="bo-sch-cls"
              onClick={() => setSearchOpen(false)}
            >
              닫기
            </button>
            <fieldset className="bo-sch">
              <h3>Search</h3>
              <form onSubmit={handleSearchSubmit}>
                <div className="bo-sch-box">
                  <div className="bo-sch-inner">
                    <select
                      aria-label="검색 대상"
                      value={field}
                      onChange={(e) => setField(e.target.value as SearchField)}
                    >
                      <option value="all">제목+내용</option>
                      <option value="title">제목</option>
                      <option value="excerpt">내용</option>
                    </select>
                    <input
                      type="text"
                      value={draftQuery}
                      onChange={(e) => setDraftQuery(e.target.value)}
                      placeholder="검색어를 입력해주세요"
                    />
                    <button type="submit" className="sch-btn">
                      검색
                    </button>
                  </div>
                </div>
              </form>
            </fieldset>
          </div>
        )}
      </div>
    </main>
  );
}
