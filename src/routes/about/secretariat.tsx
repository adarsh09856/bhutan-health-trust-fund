import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "@/components/page-hero";
import { PageRenderer } from "@/components/page-renderer";
import { AboutBottomCapsule } from "@/components/about-bottom-capsule";
import drGyamboDirector from "@/assets/bhtf/trustees/gyembo_sithey_portrait.jpg";
import staffSonamChojay from "@/assets/bhtf/secretariat/sonam_chojay.jpg";
import staffThinleyWangchuk from "@/assets/bhtf/secretariat/thinley_wangchuk_v2026_sharp.jpg";
import staffRinchenPhuntsho from "@/assets/bhtf/secretariat/rinchen_phuntsho.jpg";
import staffTsheringChoden from "@/assets/bhtf/secretariat/tshering_choden.jpg";
import { useLanguage } from "@/lib/i18n/language-context";
import { getPublicPage } from "@/lib/api/public.functions";
import type { PageBlockSection } from "@/lib/db/schema";

export const Route = createFileRoute("/about/secretariat")({
  loader: async () => ({
    page: await getPublicPage({ data: { slug: "about-secretariat" } }).catch(() => null),
  }),
  head: () => ({
    meta: [
      { title: "Secretariat & Key Personnel | Bhutan Health Trust Fund" },
      {
        name: "description",
        content: "Director Mr. Gyembo Sithey, PhD, Bhutan Health Trust Fund Secretariat.",
      },
    ],
  }),
  component: SecretariatPage,
});

interface SecretariatMember {
  id: string;
  orderNumber: number;
  name: string;
  nameDz: string;
  designation: string;
  designationDz: string;
  division: string;
  divisionDz: string;
  bio: string;
  bioDz: string;
  image: string;
}

const secretariatMembers: SecretariatMember[] = [
  {
    id: "director-gyambo-sithey",
    orderNumber: 1,
    name: "Mr. Gyembo Sithey, PhD",
    nameDz: "སྐུ་ཞབས་ རྒྱལ་མཚན་སི་ཐེ། (འབུམ་རམས་པ)",
    designation: "Director",
    designationDz: "མདོ་ཆེན།",
    division: "Secretariat",
    divisionDz: "དྲུང་ཆེན་ཡིག་ཚང་།",
    bio: "Mr. Gyembo Sithey, PhD serves as Director of the Bhutan Health Trust Fund Secretariat and Member Secretary to the Board of Directors. With extensive leadership in public health policy, epidemiological research, and health financing, he oversees the execution of Board policies, endowment capital growth, bilateral donor partnerships, and statutory governance.",
    bioDz:
      "སྐུ་ཞབས་ རྒྱལ་མཚན་སི་ཐེ་མཆོག་གིས་ འབྲུག་གསོ་བའི་བློ་གཏད་མ་དངུལ་གྱི་དྲུང་ཆེན་ཡིག་ཚང་གི་མདོ་ཆེན་དང་ བཀོད་ཚོགས་ཀྱི་དྲུང་ཆེན་སྦེ་ཕྱག་ལཱ་གནངམ་ཨིན།",
    image: drGyamboDirector,
  },
  {
    id: "officer-sonam-chojay", orderNumber: 4,
    name: "Mr. Sonam Chojay", nameDz: "སྐུ་ཞབས་ བསོད་ནམས་ཆོས་རྒྱལ།",
    designation: "Accounts Officer", designationDz: "རྩིས་ཁྲ་འགོ་དཔོན།",
    division: "Administration & Finance Division", divisionDz: "སྲིད་སྐྱོང་དང་ དངུལ་རྩིས་སྡེ་ཚན།",
    bio: "Mr. Sonam Chojay oversees statutory accounting, financial reporting, and expenditure controls across the BHTF Secretariat. He ensures compliance with Royal Audit Authority standards, manages disbursement audits for healthcare procurements, and coordinates annual statutory financial statements.",
    bioDz: "སྐུ་ཞབས་ བསོད་ནམས་ཆོས་རྒྱལ་གྱིས་ དྲུང་ཆེན་ཡིག་ཚང་གི་ ཁྲིམས་མཐུན་རྩིས་ཁྲ་དང་ དངུལ་རྩིས་སྙན་ཞུ་ དེ་ལས་ ཟད་འགྲོ་དོ་དམ་ཚུ་གི་འགན་ཁུར་འབགཔ་ཨིན།",
    image: staffSonamChojay,
  },
  {
    id: "officer-thinley-wangchuk", orderNumber: 3,
    name: "Mr. Thinley Wangchuk", nameDz: "སྐུ་ཞབས་ འཕྲིན་ལས་དབང་ཕྱུག",
    designation: "Senior Investment Officer", designationDz: "མ་རྩ་བཙུགས་བཞག་འགོ་དཔོན་གཙོ་འཛིན།",
    division: "Investment Management Division", divisionDz: "མ་རྩ་བདག་སྐྱོང་སྡེ་ཚན།",
    bio: "Mr. Thinley Wangchuk leads endowment portfolio management, asset allocation strategies, and liquidity monitoring. He focuses on yield optimization across Royal Government Treasury Bonds, commercial term deposits, and sovereign investment instruments to safeguard BHTF’s capital reserves.",
    bioDz: "སྐུ་ཞབས་ འཕྲིན་ལས་དབང་ཕྱུག་གིས་ མ་རྩ་བཙུགས་བཞག་དང་ མ་རྩ་བགོ་བཀྲམ་ དེ་ལས་ དངུལ་རྐྱང་ཉེན་སྲུང་གི་ལས་དོན་ཚུ་འགན་ལེན་འབདཝ་ཨིན།",
    image: staffThinleyWangchuk,
  },
  {
    id: "staff-rinchen-phuntsho", orderNumber: 5,
    name: "Mr. Rinchen Phuntsho", nameDz: "སྐུ་ཞབས་ རིན་ཆེན་ཕུན་ཚོགས།",
    designation: "Driver", designationDz: "སྣུམ་འཁོར་གཏོང་མི།",
    division: "Secretariat", divisionDz: "དྲུང་ཆེན་ཡིག་ཚང་།",
    bio: "Mr. Rinchen Phuntsho serves as the driver for the BHTF Secretariat, providing safe and reliable transport for staff and official duties.",
    bioDz: "སྐུ་ཞབས་ རིན་ཆེན་ཕུན་ཚོགས་མཆོག་གིས་ འབྲུག་གསོ་བའི་བློ་གཏད་མ་དངུལ་གྱི་དྲུང་ཆེན་ཡིག་ཚང་ལུ་ སྣུམ་འཁོར་གཏོང་མིའི་ཞབས་ཏོག་གནངམ་ཨིན།",
    image: staffRinchenPhuntsho,
  },
  {
    id: "officer-tshering-choden", orderNumber: 2,
    name: "Ms. Tshering Choden", nameDz: "སྐུ་ཞབས་ ཚེ་རིང་ཆོས་ལྡན།",
    designation: "Senior Program Officer", designationDz: "ལས་རིམ་འགོ་དཔོན་གཙོ་འཛིན།",
    division: "Programme Division", divisionDz: "ལས་རིམ་སྡེ་ཚན།",
    bio: "Ms. Tshering Choden coordinates nationwide procurement programmes for essential medicines, traditional medicines, and universal vaccines. Working closely with the Ministry of Health and international suppliers, she monitors supply-chain integrity and national healthcare needs.",
    bioDz: "སྐུ་ཞབས་ ཚེ་རིང་ཆོས་ལྡན་གྱིས་ གསོ་བའི་ལྷན་ཁག་དང་མཉམ་འབྲེལ་ཐོག་ སྨན་རྫས་དང་སྨན་ཁབ་མཁོ་སྒྲུབ་ལས་རིམ་ཚུ་འགོ་འདྲེན་འཐབ་ཨིན།",
    image: staffTsheringChoden,
  },
];

function SecretariatMemberCard({
  member,
  isActive,
  onToggle,
  isDzongkha,
}: {
  member: SecretariatMember;
  isActive: boolean;
  onToggle: () => void;
  isDzongkha: boolean;
}) {
  const displayName = isDzongkha ? member.nameDz : member.name;
  const displayRole = isDzongkha ? member.designationDz : member.designation;
  const displayDiv = isDzongkha ? member.divisionDz : member.division;
  const displayBio = isDzongkha ? member.bioDz : member.bio;
  const isDirector = member.orderNumber === 1;

  return (
    <article
      className={`group relative w-full h-full rounded-2xl bg-white border-2 transition-all duration-300 shadow-sm hover:shadow-xl overflow-hidden flex flex-col min-h-[285px] ${
        isActive
          ? "border-emerald-700 ring-4 ring-emerald-500/20 shadow-xl"
          : "border-slate-200/90 hover:border-emerald-600/60"
      }`}
    >
      <button
        type="button"
        aria-expanded={isActive}
        aria-label={`${displayName}: ${isActive ? "hide details" : "show details"}`}
        onClick={onToggle}
        className="flex flex-col h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-emerald-700 cursor-pointer"
      >
        {/* Role Header Strip */}
        <div
          className={`w-full px-3 py-1.5 text-center border-b text-[11px] font-bold uppercase tracking-wider ${
            isDirector
              ? "bg-emerald-900 text-amber-200 border-emerald-950"
              : "bg-emerald-50/80 text-emerald-900 border-emerald-100"
          }`}
        >
          {displayRole}
        </div>

        {/* Compact Uniform Portrait Container */}
        <div className="relative w-full bg-gradient-to-b from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0]/40 flex items-center justify-center px-4 pt-4 pb-3 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#059669_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />

          <img
            src={member.image}
            alt={displayName}
            width={116}
            height={132}
            decoding="async"
            className="relative z-10 w-[116px] h-[132px] aspect-[7/8] rounded-xl bg-white object-cover object-top shadow-sm ring-1 ring-slate-200/80 group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Front Footer Info */}
        <div className="px-3.5 py-3 bg-white border-t border-slate-100 flex-1 flex flex-col justify-between text-center">
          <div>
            <h3 className="font-serif text-sm sm:text-[15px] font-bold text-slate-900 group-hover:text-emerald-950 transition-colors leading-snug">
              {displayName}
            </h3>
            <p className="text-[11px] text-slate-600 font-medium leading-snug mt-1">
              {displayDiv}
            </p>
          </div>
        </div>
      </button>

      {/* Bio Reveal Overlay on Click or Hover */}
      <div
        onClick={onToggle}
        className={`absolute inset-0 bg-white/98 backdrop-blur-md p-4 flex flex-col justify-between transition-all duration-300 z-20 rounded-2xl border-2 border-emerald-700/50 shadow-2xl cursor-pointer ${
          isActive
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:opacity-100 group-focus-within:pointer-events-auto"
        }`}
      >
        <div className="space-y-1">
          <span className="font-mono text-[10px] font-bold text-slate-400">#{member.orderNumber}</span>
          <div>
            <h3 className="font-serif text-sm sm:text-base font-bold text-slate-900 leading-snug">
              {displayName}
            </h3>
            <p className="text-[11px] sm:text-xs font-bold text-emerald-800 mt-0.5">
              {displayRole}
            </p>
            <p className="text-[11px] text-slate-500 font-medium leading-snug">{displayDiv}</p>
          </div>
        </div>

        <div className="my-2 py-2 border-y border-slate-200/80 overflow-y-auto max-h-[140px] pr-1">
          <p className="text-[11px] sm:text-xs text-slate-700 leading-relaxed font-sans">
            {displayBio}
          </p>
        </div>

        <p className="text-[10px] text-slate-500">
          {isDzongkha ? "ཞིབ་ཕྲ་བསྡམ་པའི་དོན་ལུ་སླར་ཡང་ཨེབ།" : "Click to close details."}
        </p>
      </div>
    </article>
  );
}

function SecretariatPage() {
  const { page } = Route.useLoaderData();
  const { t, isDzongkha } = useLanguage();
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const handleToggleCard = (id: string) => {
    setActiveCardId((prev) => (prev === id ? null : id));
  };

  const director = secretariatMembers[0];
  const staffMembers = secretariatMembers.slice(1).sort((a, b) => a.orderNumber - b.orderNumber);

  return (
    <div className="space-y-14 sm:space-y-20 pb-28 sm:pb-32 bg-[#FAF8F3] bg-bhutan-lattice">
      <PageHero
        title={t("secretariat_page_title", "Secretariat")}
        subtitle={t(
          "secretariat_page_subtitle",
          "The executive arm of the Bhutan Health Trust Fund executing day-to-day operations, endowment investments, and healthcare procurement disbursements.",
        )}
        breadcrumb={[
          { label: t("nav_home", "Home"), to: "/" },
          { label: t("nav_about_us", "About Us"), to: "/about" },
          { label: t("secretariat_page_title", "Secretariat") },
        ]}
      />

      {/* Connected Secretariat Hierarchy: Director at top, all officers & staff together in compact uniform cards */}
      <section
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative"
        data-bhtf-section="secretariat-roster"
      >
        <div className="rounded-3xl bg-white/95 backdrop-blur-xs border border-slate-200/90 shadow-card p-5 sm:p-8 lg:p-10">
          {/* 1. Director Node */}
          <div className="flex flex-col items-center">
            <div className="w-full max-w-[240px]">
              <SecretariatMemberCard
                member={director}
                isActive={activeCardId === director.id}
                onToggle={() => handleToggleCard(director.id)}
                isDzongkha={isDzongkha}
              />
            </div>
            <div className="w-px h-7 sm:h-9 bg-slate-300" aria-hidden="true" />
          </div>

          {/* Horizontal Org-Chart Branch Line (Desktop 4-column tier) */}
          <div className="hidden lg:block max-w-[1000px] mx-auto px-[117px]" aria-hidden="true">
            <div className="h-px bg-slate-300 w-full" />
            <div className="flex justify-between">
              {[0, 1, 2, 3].map((slot) => (
                <div key={slot} className="w-px h-6 bg-slate-300" />
              ))}
            </div>
          </div>

          {/* 2. Secretariat Team Together in Compact Uniform Cards */}
          <div className="flex flex-wrap justify-center items-stretch gap-4 sm:gap-5 max-w-[1040px] mx-auto pt-2 lg:pt-0">
            {staffMembers.map((member) => (
              <div key={member.id} className="w-full max-w-[250px] sm:w-[235px] flex">
                <SecretariatMemberCard
                  member={member}
                  isActive={activeCardId === member.id}
                  onToggle={() => handleToggleCard(member.id)}
                  isDzongkha={isDzongkha}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageRenderer
        sections={((page?.sections || []) as PageBlockSection[]).filter(
          (section) => section.type !== "hero",
        )}
        pageSlug="about-secretariat"
      />

      {/* Pinned Floating Bottom Sub-pages Navigation Capsule */}
      <AboutBottomCapsule />
    </div>
  );
}
