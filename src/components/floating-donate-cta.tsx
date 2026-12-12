import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-context";

/** Persistent high-contrast Donate button accessible across all public routes. */
export function FloatingDonateCta() {
  const { pathname } = useLocation();
  const { t, isDzongkha } = useLanguage();
  const [footerVisible, setFooterVisible] = useState(false);

  // Hide automatically when the site footer is in view so Contact info is never covered
  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return;
    const footer = document.querySelector("footer");
    if (!footer) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setFooterVisible(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.05 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, [pathname]);

  // Hide only on pages whose entire canvas is already the donation flow.
  if (pathname === "/donate" || pathname === "/get-involved") {
    return null;
  }

  const hasBottomCapsule = pathname === "/about" || pathname.startsWith("/about/");

  return (
    <div
      style={{
        bottom: hasBottomCapsule
          ? "calc(1.5rem + env(safe-area-inset-bottom, 0px))"
          : "calc(1rem + env(safe-area-inset-bottom, 0px))",
        right: "calc(1rem + env(safe-area-inset-right, 0px))",
      }}
      className={`fixed z-40 sm:right-6 transition-all duration-200 ${
        hasBottomCapsule ? "hidden xl:block" : ""
      } ${footerVisible ? "opacity-0 pointer-events-none translate-y-3" : "pointer-events-auto"}`}
    >
      <Link
        to="/donate"
        aria-label={isDzongkha ? "ཞལ་འདེབས་ཕུལ།" : "Donate to Bhutan Health Trust Fund"}
        className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FBBF24] via-[#F59E0B] to-[#D97706] hover:from-[#FDE68A] hover:to-[#F59E0B] text-[#062822] font-black text-xs sm:text-sm md:text-base px-4 sm:px-6 py-2.5 sm:py-3.5 shadow-[0_12px_32px_-4px_rgba(217,119,6,0.55)] ring-2 ring-white/95 hover:scale-[1.04] active:scale-95 transition-all"
      >
        <Heart className="size-4 sm:size-5 fill-[#062822] text-[#062822] shrink-0 group-hover:scale-110 transition-transform motion-reduce:transform-none" aria-hidden="true" />
        <span>{isDzongkha ? "ཞལ་འདེབས་ཕུལ།" : t("nav_donate", "Donate Now")}</span>
      </Link>
    </div>
  );
}
