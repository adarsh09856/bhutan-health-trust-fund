import React, { useState } from "react";
import { UserRound } from "lucide-react";

export interface FiduciaryMember {
  id: string;
  orderNumber: number;
  name: string;
  nameDz?: string;
  role: string;
  roleDz?: string;
  organization: string;
  organizationDz?: string;
  badge: string;
  badgeDz?: string;
  desc: string;
  descDz?: string;
  tags: string[];
  tagsDz?: string[];
  photo?: string;
  fallbackPhoto?: string;
  theme?: "emerald" | "amber";
}

interface FiduciaryMemberCardProps {
  member: FiduciaryMember;
  isActive: boolean;
  onToggle: () => void;
  isDzongkha: boolean;
  showNumber?: boolean;
  variant?: "default" | "compact";
}

export function FiduciaryMemberCard({
  member,
  isActive,
  onToggle,
  isDzongkha,
  showNumber = true,
  variant = "default",
}: FiduciaryMemberCardProps) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const isAmber = member.theme === "amber";
  const isCompact = variant === "compact";

  const borderColor = isAmber
    ? isActive
      ? "border-amber-600 ring-4 ring-amber-500/20 shadow-xl"
      : "border-slate-200/90 hover:border-amber-500/60"
    : isActive
      ? "border-emerald-700 ring-4 ring-emerald-500/20 shadow-xl"
      : "border-slate-200/90 hover:border-emerald-600/60";

  const hoverBorderColor = isAmber ? "border-amber-600/50" : "border-emerald-700/50";
  const roleTextColor = isAmber ? "text-amber-800" : "text-emerald-800";
  const tagBg = isAmber
    ? "bg-amber-50/80 text-amber-950 border-amber-200/60"
    : "bg-emerald-50/80 text-emerald-950 border-emerald-200/60";

  const displayName = isDzongkha && member.nameDz ? member.nameDz : member.name;
  const displayRole = isDzongkha && member.roleDz ? member.roleDz : member.role;
  const displayOrg =
    isDzongkha && member.organizationDz ? member.organizationDz : member.organization;
  const displayDesc = isDzongkha && member.descDz ? member.descDz : member.desc;
  const displayTags = isDzongkha && member.tagsDz ? member.tagsDz : member.tags;

  return (
    <article
      className={`group relative w-full h-full bg-white border-2 transition-all duration-300 shadow-sm hover:shadow-xl overflow-hidden flex flex-col ${
        isCompact ? "rounded-2xl min-h-[285px]" : "rounded-3xl min-h-[360px]"
      } ${borderColor}`}
    >
      <button
        type="button"
        aria-expanded={isActive}
        aria-label={`${displayName}: ${isActive ? "hide details" : "show details"}`}
        onClick={onToggle}
        className="flex flex-col h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-emerald-700 cursor-pointer"
      >
        {/* Role Header Strip in Compact Org-Chart Mode (BHTF style) */}
        {isCompact && (
          <div
            className={`w-full px-3 py-1.5 text-center border-b text-[11px] font-bold uppercase tracking-wider ${
              member.role.toLowerCase().includes("chair")
                ? "bg-emerald-900 text-amber-200 border-emerald-950"
                : member.role.toLowerCase().includes("secretary")
                  ? "bg-amber-50 text-amber-900 border-amber-200/80"
                  : "bg-emerald-50/80 text-emerald-900 border-emerald-100"
            }`}
          >
            {displayRole}
          </div>
        )}

        {/* Photo Container: Uniform reduced portrait frame across all cards */}
        <div
          className={`relative w-full bg-gradient-to-b from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0]/40 flex items-center justify-center overflow-hidden ${
            isCompact ? "px-4 pt-4 pb-3" : "p-4 sm:p-5"
          }`}
        >
          <div
            className={`absolute inset-0 opacity-10 [background-size:16px_16px] ${
              isAmber
                ? "bg-[radial-gradient(#d97706_1px,transparent_1px)]"
                : "bg-[radial-gradient(#059669_1px,transparent_1px)]"
            }`}
          />

          {showNumber && !isCompact && (
            <span className="absolute left-3.5 top-3.5 z-20 inline-flex size-7 items-center justify-center rounded-full bg-slate-900/90 font-mono text-[11px] font-bold text-white shadow-sm ring-2 ring-white">
              {member.orderNumber}
            </span>
          )}

          {member.photo && !photoFailed ? (
            <img
              src={member.photo}
              alt={displayName}
              width={isCompact ? 116 : 156}
              height={isCompact ? 132 : 176}
              decoding="async"
              className={`relative z-10 rounded-xl bg-white object-cover object-top shadow-sm ring-1 ring-slate-200/80 group-hover:scale-105 transition-transform duration-500 ${
                isCompact
                  ? "w-[116px] h-[132px] aspect-[7/8]"
                  : "w-[156px] h-[176px] aspect-[7/8]"
              }`}
              onError={(event) => {
                const image = event.currentTarget;
                if (member.fallbackPhoto && image.dataset.fallbackApplied !== "true") {
                  image.dataset.fallbackApplied = "true";
                  image.src = member.fallbackPhoto;
                } else {
                  setPhotoFailed(true);
                }
              }}
            />
          ) : (
            <div
              className={`relative z-10 flex rounded-xl bg-white items-center justify-center text-slate-300 shadow-sm ring-1 ring-slate-200/80 ${
                isCompact
                  ? "w-[116px] h-[132px] aspect-[7/8]"
                  : "w-[156px] h-[176px] aspect-[7/8]"
              }`}
              aria-label={`${displayName} portrait not available`}
            >
              <UserRound className={isCompact ? "h-14 w-14" : "h-20 w-20"} strokeWidth={1.1} aria-hidden="true" />
            </div>
          )}
        </div>

        {/* Front Footer Info */}
        <div
          className={`bg-white border-t border-slate-100 flex-1 flex flex-col justify-between ${
            isCompact ? "px-3.5 py-3 text-center" : "p-5 text-left"
          }`}
        >
          <div>
            {!isCompact && (
              <span
                className={`text-[10px] font-mono uppercase tracking-widest font-bold block mb-1 ${roleTextColor}`}
              >
                {displayOrg}
              </span>
            )}
            <h3
              className={`font-serif font-bold text-slate-900 group-hover:text-emerald-950 transition-colors leading-snug ${
                isCompact ? "text-sm sm:text-[15px]" : "text-lg sm:text-xl"
              }`}
            >
              {displayName}
            </h3>
            {isCompact ? (
              <p className="text-[11px] text-slate-600 font-medium leading-snug mt-1">
                {displayOrg}
              </p>
            ) : (
              <p className={`text-xs sm:text-sm font-semibold mt-1 ${roleTextColor}`}>
                {displayRole}
              </p>
            )}
          </div>
        </div>
      </button>

      {/* Fiduciary Bio Overlay on Click or Hover */}
      <div
        onClick={onToggle}
        className={`absolute inset-0 bg-white/98 backdrop-blur-md flex flex-col justify-between transition-all duration-300 z-20 border-2 cursor-pointer ${
          isCompact ? "p-4 rounded-2xl" : "p-6 rounded-3xl"
        } ${hoverBorderColor} shadow-2xl ${
          isActive
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto"
        }`}
      >
        <div className="space-y-1">
          {showNumber && (
            <span className="font-mono text-[10px] font-bold text-slate-400">#{member.orderNumber}</span>
          )}
          <div>
            <h3 className={`font-serif font-bold text-slate-900 leading-snug ${isCompact ? "text-sm sm:text-base" : "text-lg sm:text-xl"}`}>
              {displayName}
            </h3>
            <p className={`text-[11px] sm:text-xs font-bold mt-0.5 ${roleTextColor}`}>{displayRole}</p>
            <p className="text-[11px] text-slate-500 font-medium leading-snug">{displayOrg}</p>
          </div>
        </div>

        <div className={`my-2 py-2 border-y border-slate-200/80 overflow-y-auto pr-1 space-y-2 ${isCompact ? "max-h-[135px]" : "max-h-[210px]"}`}>
          {displayDesc && (
            <p className="text-[11px] sm:text-xs text-slate-700 leading-relaxed font-sans">
              {displayDesc}
            </p>
          )}

          {displayTags.length > 0 && (
            <div className="pt-1">
              <span className="text-[9px] font-mono uppercase tracking-wider text-slate-400 font-bold block mb-1">
                {isDzongkha ? "གཙོ་བོའི་འགན་ཁུར།" : "Institutional Focus"}
              </span>
              <div className="flex flex-wrap gap-1">
                {displayTags.map((tag, idx) => (
                  <span
                    key={idx}
                    className={`text-[10px] font-sans font-medium px-2 py-0.5 rounded-md border ${tagBg}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <p className="text-[10px] text-slate-500">
          {isDzongkha
            ? "ཞིབ་ཕྲ་བསྡམ་པའི་དོན་ལུ་སླར་ཡང་ཨེབ།"
            : "Click to close details."}
        </p>
      </div>
    </article>
  );
}
