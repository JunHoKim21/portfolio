"use client";

import { useEffect, useRef } from "react";
import type { RefPageData } from "@/lib/refPages";

function loadExternalScript(src: string): Promise<void> {
  return new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[data-ref-src="${CSS.escape(src)}"]`
    );
    if (existing) {
      resolve();
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    s.dataset.refSrc = src;
    s.onload = () => resolve();
    s.onerror = () => resolve();
    document.body.appendChild(s);
  });
}

export default function ReferencePageRenderer({ page }: { page: RefPageData }) {
  const executedRef = useRef(false);

  useEffect(() => {
    if (page.bodyClass) {
      document.body.className = page.bodyClass;
    }
    if (executedRef.current) return;
    executedRef.current = true;

    let cancelled = false;
    (async () => {
      for (const item of page.scripts) {
        if (cancelled) return;
        if (item.type === "external" && item.src) {
          await loadExternalScript(item.src);
        } else if (item.type === "inline" && item.code) {
          try {
            const s = document.createElement("script");
            s.textContent = item.code;
            document.body.appendChild(s);
          } catch {
            // ignore isolated third-party script error
          }
        }
      }
      if (!cancelled) {
        const w = window as unknown as {
          jQuery?: {
            (cb: () => void): void;
            (target: Window): { triggerHandler: (ev: string) => void };
          };
          ScrollTrigger?: { refresh?: () => void };
        };
        let fired = false;
        const fireLoad = () => {
          if (cancelled || fired) return;
          fired = true;
          if (typeof w.jQuery === "function") {
            w.jQuery(window).triggerHandler("load");
          } else {
            window.dispatchEvent(new Event("load"));
          }
          window.dispatchEvent(new Event("resize"));
          setTimeout(() => {
            w.ScrollTrigger?.refresh?.();
          }, 700);
        };
        const scheduleFire = () => {
          if (typeof w.jQuery === "function") {
            w.jQuery(() => setTimeout(fireLoad, 80));
          } else {
            setTimeout(fireLoad, 80);
          }
        };
        if (document.readyState === "complete") {
          scheduleFire();
        } else {
          window.addEventListener("load", scheduleFire, { once: true });
          setTimeout(scheduleFire, 1200);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [page]);

  return (
    <>
      {page.stylesheets.map((href, idx) => (
        <link key={`${href}-${idx}`} rel="stylesheet" href={href} />
      ))}
      {page.inlineStyles.map((css, idx) => (
        <style key={`inline-style-${idx}`} dangerouslySetInnerHTML={{ __html: css }} />
      ))}
      <div
        id="ref-page-root"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: page.bodyHtml }}
      />
    </>
  );
}
