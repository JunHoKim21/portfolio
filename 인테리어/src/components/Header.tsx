"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteContent } from "@/data/siteContent";

export default function Header() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const lastScrollY = useRef(0);

  useEffect(() => {
    const updateHeaderState = () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY.current && currentY > 70) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY.current = currentY;

      // Sticky overlap-safe theme detection: pick the LAST matching section
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-header]")
      );
      const probeY = 44;
      let resolved: "light" | "dark" = "light";
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const val = sec.getAttribute("data-header");
          if (val === "dark" || val === "light") {
            resolved = val;
          }
        }
      }
      setTheme(resolved);
    };

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
    window.addEventListener("resize", updateHeaderState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateHeaderState);
      window.removeEventListener("resize", updateHeaderState);
    };
  }, [pathname]);

  return (
    <header
      className={`site-header${hidden ? " hide" : ""}`}
      data-theme={theme}
    >
      <div className="header-wrap">
        <h1 className="logo">
          <Link href="/">
            <img src={siteContent.meta.logo} alt={siteContent.meta.brandName} />
          </Link>
        </h1>
        <nav aria-label="주요 메뉴">
          <ul>
            {siteContent.navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={isActive ? "is-active" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
