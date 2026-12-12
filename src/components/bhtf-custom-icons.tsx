import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

/* ============================================================================
 * 1. Core Pillars Dual-Tone Custom SVG Badges (Homepage Quick Links)
 * ============================================================================ */

export function PillarMedicinesSvg({ className = "size-7", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="6" y="10" width="20" height="24" rx="5" fill="#0B4F42" fillOpacity="0.14" stroke="#0B4F42" strokeWidth="2" />
      <rect x="10" y="5" width="12" height="5" rx="2" fill="#00A896" />
      <path d="M16 17v10M11 22h10" stroke="#0B4F42" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="23" y="18" width="12" height="16" rx="6" transform="rotate(-25 23 18)" fill="#00A896" fillOpacity="0.24" stroke="#0B4F42" strokeWidth="1.8" />
      <path d="M25.5 24.5l7.2-3.3" stroke="#0B4F42" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function PillarVaccineSvg({ className = "size-7", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M20 4l12 5v9.5c0 8.2-5.1 14.5-12 17.5C13.1 33 8 26.7 8 18.5V9l12-5z"
        fill="#F59E0B"
        fillOpacity="0.18"
        stroke="#B45309"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="17" y="12" width="6" height="13" rx="2" fill="#D97706" fillOpacity="0.28" stroke="#92400E" strokeWidth="1.8" />
      <path d="M20 9v3M20 25v4M17 16h6" stroke="#92400E" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function PillarTraditionalSvg({ className = "size-7", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M20 7c3.5 4.2 5.2 8.2 5.2 12.2 0 2.9-2.3 5.3-5.2 5.3s-5.2-2.4-5.2-5.3C14.8 15.2 16.5 11.2 20 7z"
        fill="#059669"
        fillOpacity="0.22"
        stroke="#065F46"
        strokeWidth="1.9"
      />
      <path
        d="M11 14c3.6 1 6.2 3.3 7.6 6.8-3.6.7-6.8-.4-8.8-2.9-.7-.9-.4-4.2 1.2-3.9zM29 14c-3.6 1-6.2 3.3-7.6 6.8 3.6.7 6.8-.4 8.8-2.9.7-.9.4-4.2-1.2-3.9z"
        fill="#10B981"
        fillOpacity="0.26"
        stroke="#065F46"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M9 26c0 4.4 4.9 8 11 8s11-3.6 11-8H9z" fill="#065F46" fillOpacity="0.16" stroke="#065F46" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function PillarAccessSvg({ className = "size-7", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className} {...props}>
      <circle cx="20" cy="20" r="14" fill="#10B981" fillOpacity="0.16" stroke="#047857" strokeWidth="2" />
      <path
        d="M20 29s-8-4.9-8-10.6c0-2.6 2-4.6 4.5-4.6 1.5 0 2.8.7 3.5 1.9.7-1.2 2-1.9 3.5-1.9 2.5 0 4.5 2 4.5 4.6C28 24.1 20 29 20 29z"
        fill="#059669"
        fillOpacity="0.28"
        stroke="#065F46"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M20 18.2v4.6M17.7 20.5h4.6" stroke="#064E3B" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function PillarFinancingSvg({ className = "size-7", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M6 15L20 7l14 8H6z" fill="#D4A237" fillOpacity="0.28" stroke="#0F766E" strokeWidth="2" strokeLinejoin="round" />
      <path d="M10 15v13M16.7 15v13M23.3 15v13M30 15v13" stroke="#0F766E" strokeWidth="2" strokeLinecap="round" />
      <rect x="6" y="28" width="28" height="5" rx="2" fill="#0F766E" fillOpacity="0.2" stroke="#0F766E" strokeWidth="2" />
      <circle cx="29" cy="12" r="4.5" fill="#F59E0B" stroke="#92400E" strokeWidth="1.6" />
    </svg>
  );
}

/* ============================================================================
 * 2. Gradient Impact Stats Band Icons (High-Contrast Luminous Gold/Mint)
 * ============================================================================ */

export function StatEndowmentSvg({ className = "size-6", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M16 3l10 4v8c0 6.8-4.2 12-10 14-5.8-2-10-7.2-10-14V7l10-4z"
        fill="#FCD34D"
        fillOpacity="0.24"
        stroke="#FDE68A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="15.5" r="5" fill="#34D399" fillOpacity="0.35" stroke="#FFFFFF" strokeWidth="1.8" />
      <path d="M16 12.8v5.4M13.8 14.5h4.4" stroke="#FDE68A" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function StatFreeCareSvg({ className = "size-6", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M16 27S5.5 20.5 5.5 12.4C5.5 8.8 8.3 6 11.7 6c2 0 3.5.9 4.3 2.4C16.8 6.9 18.3 6 20.3 6c3.4 0 6.2 2.8 6.2 6.4C26.5 20.5 16 27 16 27z"
        fill="#FCD34D"
        fillOpacity="0.24"
        stroke="#FDE68A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M16 12v7M12.5 15.5h7" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function StatFormularySvg({ className = "size-6", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="6" y="13" width="20" height="13" rx="3.5" fill="#34D399" fillOpacity="0.28" stroke="#FDE68A" strokeWidth="2" />
      <path d="M11 13V9.5A2.5 2.5 0 0113.5 7h5A2.5 2.5 0 0121 9.5V13" stroke="#FFFFFF" strokeWidth="2" />
      <path d="M16 16.5v6M13 19.5h6" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function StatDzongkhagsSvg({ className = "size-6", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M16 4c4.7 0 8.5 3.7 8.5 8.4 0 6.2-8.5 15.6-8.5 15.6S7.5 18.6 7.5 12.4C7.5 7.7 11.3 4 16 4z"
        fill="#FCD34D"
        fillOpacity="0.24"
        stroke="#FDE68A"
        strokeWidth="2"
      />
      <circle cx="16" cy="12.5" r="3.4" fill="#34D399" stroke="#FFFFFF" strokeWidth="1.8" />
    </svg>
  );
}

export function StatMatchSvg({ className = "size-6", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M16 5v20M9 26h14M7 10h18" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" />
      <path d="M7 10l-3.5 8h7L7 10zM25 10l-3.5 8h7L25 10z" fill="#34D399" fillOpacity="0.3" stroke="#FFFFFF" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

/* ============================================================================
 * 3. Homepage Card Section Header & Feature Badges
 * ============================================================================ */

export function BadgeNewsSvg({ className = "size-7", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="4" y="4" width="28" height="28" rx="9" fill="#0B4F42" fillOpacity="0.1" />
      <rect x="9" y="10" width="18" height="16" rx="2.5" fill="#FFFFFF" stroke="#0B4F42" strokeWidth="1.8" />
      <rect x="12" y="13.5" width="7" height="5" rx="1" fill="#00A896" fillOpacity="0.35" stroke="#0B4F42" strokeWidth="1.3" />
      <path d="M21.5 14.5h3M21.5 18h3M12 22h12" stroke="#0B4F42" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function BadgeAnnouncementSvg({ className = "size-7", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="4" y="4" width="28" height="28" rx="9" fill="#D97706" fillOpacity="0.14" />
      <path d="M11 16.5v3a1.5 1.5 0 001.5 1.5h2l6.5 4.2V10.8L14.5 15h-2a1.5 1.5 0 00-1.5 1.5z" fill="#F59E0B" fillOpacity="0.3" stroke="#B45309" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M24.5 14.5c1.4 1.8 1.4 5.2 0 7M26.8 12.5c2.2 2.9 2.2 8.1 0 11" stroke="#B45309" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function BadgeCareerSvg({ className = "size-7", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="4" y="4" width="28" height="28" rx="9" fill="#0F766E" fillOpacity="0.12" />
      <rect x="9" y="13.5" width="18" height="12.5" rx="2.5" fill="#00A896" fillOpacity="0.22" stroke="#0B4F42" strokeWidth="1.8" />
      <path d="M14.5 13.5V11a1.5 1.5 0 011.5-1.5h4a1.5 1.5 0 011.5 1.5v2.5M9 18.5h18" stroke="#0B4F42" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function BadgeLocationPinSvg({ className = "size-3.5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M10 2a5.5 5.5 0 015.5 5.5c0 4.2-5.5 10.5-5.5 10.5S4.5 11.7 4.5 7.5A5.5 5.5 0 0110 2z" fill="#10B981" fillOpacity="0.25" stroke="#047857" strokeWidth="1.6" />
      <circle cx="10" cy="7.5" r="2" fill="#047857" />
    </svg>
  );
}

export function TradFeatureSvg({ variant, className = "size-6" }: { variant: 0 | 1 | 2 | 3; className?: string }) {
  if (variant === 0) {
    return (
      <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
        <circle cx="14" cy="14" r="11" fill="#059669" fillOpacity="0.14" />
        <path d="M14 7c2.8 3.2 4 6.2 4 9.2A4 4 0 0110 16.2C10 13.2 11.2 10.2 14 7z" fill="#10B981" fillOpacity="0.35" stroke="#065F46" strokeWidth="1.6" />
      </svg>
    );
  }
  if (variant === 1) {
    return (
      <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
        <circle cx="14" cy="14" r="11" fill="#D97706" fillOpacity="0.14" />
        <path d="M8 15h12c0 3.5-2.7 6-6 6s-6-2.5-6-6z" fill="#F59E0B" fillOpacity="0.35" stroke="#B45309" strokeWidth="1.6" />
        <path d="M11 11c0-1.5 1-2.5 1-3.5M14 11c0-1.5 1-2.5 1-3.5M17 11c0-1.5 1-2.5 1-3.5" stroke="#B45309" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === 2) {
    return (
      <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
        <circle cx="14" cy="14" r="11" fill="#0F766E" fillOpacity="0.14" />
        <path d="M14 6.5a5 5 0 015 5c0 3.7-5 9.5-5 9.5s-5-5.8-5-9.5a5 5 0 015-5z" fill="#00A896" fillOpacity="0.3" stroke="#0B4F42" strokeWidth="1.6" />
        <circle cx="14" cy="11.5" r="1.8" fill="#0B4F42" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
      <circle cx="14" cy="14" r="11" fill="#059669" fillOpacity="0.14" />
      <path d="M14 21s-5.5-3.4-5.5-7.4c0-1.8 1.4-3.2 3.1-3.2 1.1 0 2 .5 2.4 1.3.4-.8 1.3-1.3 2.4-1.3 1.7 0 3.1 1.4 3.1 3.2C19.5 17.6 14 21 14 21z" fill="#10B981" fillOpacity="0.35" stroke="#065F46" strokeWidth="1.6" />
    </svg>
  );
}

/* ============================================================================
 * 4. About / Mandate / Vision / Mission & Bottom Capsule Section Icons
 * ============================================================================ */

export function TenetMandateSvg({ className = "size-7", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className} {...props}>
      <circle cx="18" cy="18" r="14" fill="#059669" fillOpacity="0.14" stroke="#0B4F42" strokeWidth="1.8" />
      <circle cx="18" cy="18" r="8.5" fill="#10B981" fillOpacity="0.2" stroke="#0B4F42" strokeWidth="1.7" />
      <circle cx="18" cy="18" r="3.2" fill="#D97706" />
    </svg>
  );
}

export function TenetVisionSvg({ className = "size-7", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M4 18s5.2-9 14-9 14 9 14 9-5.2 9-14 9-14-9-14-9z" fill="#F59E0B" fillOpacity="0.18" stroke="#B45309" strokeWidth="1.9" strokeLinejoin="round" />
      <circle cx="18" cy="18" r="4.5" fill="#D97706" fillOpacity="0.35" stroke="#92400E" strokeWidth="1.8" />
      <circle cx="18" cy="18" r="1.8" fill="#92400E" />
    </svg>
  );
}

export function TenetMissionSvg({ className = "size-7", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M18 30S6 22.3 6 13.4C6 9.3 9.2 6 13.1 6c2.3 0 4 1.1 4.9 2.7C18.9 7.1 20.6 6 22.9 6 26.8 6 30 9.3 30 13.4 30 22.3 18 30 18 30z" fill="#00A896" fillOpacity="0.22" stroke="#0B4F42" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M18 13.5v7M14.5 17h7" stroke="#0B4F42" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

export function NavAboutSvg({ className = "size-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M3 10L12 4l9 6H3z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M6 10v8M10 10v8M14 10v8M18 10v8M4 19h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function NavOrganogramSvg({ className = "size-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="9" y="3" width="6" height="5" rx="1.5" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 8v4M6 12h12M6 12v3M12 12v3M18 12v3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="3.5" y="15" width="5" height="5" rx="1.3" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.6" />
      <rect x="9.5" y="15" width="5" height="5" rx="1.3" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.6" />
      <rect x="15.5" y="15" width="5" height="5" rx="1.3" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function NavDirectorsSvg({ className = "size-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M12 3l8 3.5V12c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6.5L12 3z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9.2 12.2l2 2 3.8-4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function NavAmcSvg({ className = "size-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M12 4v16M7 20h10M5 8h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M5 8l-2.5 5.5h5L5 8zM19 8l-2.5 5.5h5L19 8z" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function NavSecretariatSvg({ className = "size-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <circle cx="9" cy="8.5" r="3" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16.5" cy="9.5" r="2.3" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3.5 19c0-2.8 2.4-4.8 5.5-4.8s5.5 2 5.5 4.8M14 14.8c2.2.3 4.2 1.8 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function NavStorySvg({ className = "size-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M4 5.5A2.5 2.5 0 016.5 3H12v16H6.5A2.5 2.5 0 004 21.5v-16zM20 5.5A2.5 2.5 0 0017.5 3H12v16h5.5a2.5 2.5 0 012.5 2.5v-16z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function BhutanKnotWatermark({ className = "size-24 text-emerald-900/10", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className={className} {...props}>
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 8L92 50L50 92L8 50Z" />
        <path d="M50 22L78 50L50 78L22 50Z" />
        <path d="M36 36H64V64H36Z" />
        <path d="M50 8V36M50 64V92M8 50H36M64 50H92" />
        <circle cx="50" cy="50" r="6" />
      </g>
    </svg>
  );
}
