import { Link, useLocation } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-context";

/** Persistent high-contrast Donate button accessible across all public routes. */
export function FloatingDonateCta() {
  const { pathname } = useLocation();
  const { t, isDzongkha } = useLanguage();

  // Hide only on pages whose entire canvas is already the donation flow.
  if (pathname === "/donate" || pathname === "/get-involved") {
    return null;
  }

  const hasBottomCapsule = pathname === "/about" || pathname.startsWith("/about/");

  return (
    <div
      className={`fixed right-4 sm:right-6 z-40 pointer-events-auto ${
        hasBottomCapsule ? "bottom-20 lg:bottom-6" : "bottom-5 sm:bottom-6"
      }`}
    >
      <Link
        to="/donate"
        aria-label={isDzongkha ? "ཞལ་འདེབས་ཕུལ།" : "Donate to Bhutan Health Trust Fund"}
        className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FBBF24] via-[#F59E0B] to-[#D97706] hover:from-[#FDE68A] hover:to-[#F59E0B] text-[#062822] font-black text-sm sm:text-base px-5 sm:px-6 py-3 sm:py-3.5 shadow-[0_12px_32px_-4px_rgba(217,119,6,0.55)] ring-2 ring-white/95 hover:scale-[1.04] active:scale-95 transition-all"
      >
        <Heart className="size-4 sm:size-5 fill-[#062822] text-[#062822] shrink-0 group-hover:scale-110 transition-transform motion-reduce:transform-none" aria-hidden="true" />
        <span>{isDzongkha ? "ཞལ་འདེབས་ཕུལ།" : t("nav_donate", "Donate Now")}</span>
      </Link>
    </div>
  );
}
