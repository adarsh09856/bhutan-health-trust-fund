import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-context";

/** Persistent high-contrast Donate button accessible across all public routes. */
export function FloatingDonateCta() {
  const { pathname } = useLocation();
  const { t, isDzongkha } = useLanguage();
  const [footerVisible, setFooterVisible] = useState(false);
  const [scrolledPastTop, setScrolledPastTop] = useState(false);

  // Only reveal after scrolling past the top fold on desktop, and hide automatically near footer
  useEffect(() => {
    if (typeof window === "undefined") return;
    const onScroll = () => setScrolledPastTop(window.scrollY > 360);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      const footer = document.querySelector("footer");
      if (footer) {
        observer = new IntersectionObserver(
          (entries) => {
            setFooterVisible(entries.some((entry) => entry.isIntersecting));
          },
          { threshold: 0.05 },
        );
        observer.observe(footer);
      }
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, [pathname]);

  // Hide on pages whose canvas is the donation flow, and let the sticky header CTA serve smaller viewports cleanly
  if (pathname === "/donate" || pathname === "/get-involved") {
    return null;
  }

  const shouldHide = !scrolledPastTop || footerVisible;

  return (
    <div
      style={{
        bottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))",
        right: "calc(1.5rem + env(safe-area-inset-right, 0px))",
      }}
      className={`fixed z-40 hidden xl:block transition-all duration-200 ${
        shouldHide ? "opacity-0 pointer-events-none translate-y-3" : "pointer-events-auto"
      }`}
    >
      <Link
        to="/donate"
        aria-label={isDzongkha ? "ཞལ་འདེབས་ཕུལ།" : "Donate to Bhutan Health Trust Fund"}
        className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FBBF24] via-[#F59E0B] to-[#D97706] hover:from-[#FDE68A] hover:to-[#F59E0B] text-[#062822] font-black text-sm px-5 py-3 shadow-[0_12px_32px_-4px_rgba(217,119,6,0.55)] ring-2 ring-white/95 hover:scale-[1.04] active:scale-95 transition-all whitespace-nowrap"
      >
        <Heart className="size-4 fill-[#062822] text-[#062822] shrink-0 group-hover:scale-110 transition-transform motion-reduce:transform-none" aria-hidden="true" />
        <span>{isDzongkha ? "ཞལ་འདེབས་ཕུལ།" : t("nav_donate", "Donate Now")}</span>
      </Link>
    </div>
  );
}
