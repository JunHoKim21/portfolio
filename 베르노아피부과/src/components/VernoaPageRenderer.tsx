"use client";

import { useEffect } from "react";
import type { VernoaPageData } from "@/lib/vernoaPages";

export default function VernoaPageRenderer({ page }: { page: VernoaPageData }) {
  useEffect(() => {
    if (page.bodyClass) {
      document.body.className = page.bodyClass;
    }

    const w = window as unknown as { __vernoaBootstrap?: () => void };
    if (typeof w.__vernoaBootstrap === "function") {
      w.__vernoaBootstrap();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-vernoa-runtime="true"]'
    );
    if (existing) return;

    const s = document.createElement("script");
    s.src = "/vernoa/js/vernoa-motion.js";
    s.async = false;
    s.dataset.vernoaRuntime = "true";
    document.body.appendChild(s);
  }, [page]);

  return (
    <>
      {page.stylesheets.map((href, idx) => (
        <link key={`${href}-${idx}`} rel="stylesheet" href={href} />
      ))}
      <div
        id="vernoa-page-root"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: page.bodyHtml }}
      />
    </>
  );
}
