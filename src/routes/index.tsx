import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useMemo } from "react";
import { ArrowRight } from "lucide-react";
import {
  PillarMedicinesSvg,
  PillarVaccineSvg,
  PillarTraditionalSvg,
  PillarAccessSvg,
  PillarFinancingSvg,
  StatEndowmentSvg,
  StatFreeCareSvg,
  StatFormularySvg,
  StatDzongkhagsSvg,
  StatMatchSvg,
  BadgeNewsSvg,
  BadgeAnnouncementSvg,
  BadgeCareerSvg,
  BadgeLocationPinSvg,
  TradFeatureSvg,
  BhutanKnotWatermark,
} from "@/components/bhtf-custom-icons";
import { HomeVideoShowcase } from "@/components/home-video-showcase";
import { useLanguage } from "@/lib/i18n/language-context";
import { getPublicImpactMetrics, getPublicNews, getPublicPage } from "@/lib/api/public.functions";
import type { ImpactMetric, NewsArticle, PageBlockSection } from "@/lib/db/schema";
import { SectionEditBadge } from "@/components/public/section-edit-badge";

import kingHeroWidescreen from "@/assets/king_hero_widescreen.jpg";
import kingPortraitFourth from "@/assets/king_portrait_fourth.jpg";

// Client Field Photos
import imgDispensary from "@/assets/field/bhtf_dispensary_pharmacist.jpg";
import imgCubicles from "@/assets/field/bhtf_medicine_cubicles.jpg";
import imgCitizen from "@/assets/field/bhtf_citizen_receiving_medicine.jpg";
import imgCentralStore from "@/assets/field/bhtf_central_store.jpg";
import imgBbs from "@/assets/field/bhtf_bbs_broadcast.jpg";
import imgVaccineVial from "@/assets/field/bhtf_flu_vaccine_vial.jpg";
import imgTraditionalMed from "@/assets/field/bhtf_traditional_medicine.png";
import newsCommunity from "@/assets/news-community.jpg";
import newsReport from "@/assets/news-report.jpg";
import newsVaccine from "@/assets/news-vaccine.jpg";

export const Route = createFileRoute("/")({
  loader: async () => {
    try {
      const [metrics, news, customPage] = await Promise.all([
        getPublicImpactMetrics().catch(() => []),
        getPublicNews().catch(() => []),
        getPublicPage({ data: { slug: "home" } }).catch(() => null),
      ]);
      return {
        liveMetrics: metrics || [],
        liveNews: news || [],
        customPage,
      };
    } catch {
      return {
        liveMetrics: [],
        liveNews: [],
        customPage: null,
      };
    }
  },
  head: () => ({
    meta: [
      { title: "Bhutan Health Trust Fund — Building a Healthier Bhutan" },
      {
        name: "description",
        content:
          "Bhutan Health Trust Fund sustainably finances essential medicines and vaccines for every Bhutanese citizen across all 20 Dzongkhags.",
      },
    ],
  }),
  component: HomePage,
});

const QUICK_LINKS = [
  {
    icon: PillarMedicinesSvg,
    label: "National Essential Medicines",
    sub: "438 Modern Formulations",
    color: "bg-soft-blue text-primary border border-teal-200/70",
    to: "/our-work",
  },
  {
    icon: PillarVaccineSvg,
    label: "Vaccine Security",
    sub: "100% Childhood & Flu",
    color: "bg-amber-50 text-amber-800 border border-amber-200/70",
    to: "/our-work",
  },
  {
    icon: PillarTraditionalSvg,
    label: "Traditional Medicine",
    sub: "110 so-wai rigpa formulations",
    color: "bg-soft-green text-[oklch(0.45_0.15_155)] border border-emerald-200/70",
    to: "/our-work",
  },
  {
    icon: PillarAccessSvg,
    label: "Universal Access",
    sub: "100% Free at Point of Care",
    color: "bg-emerald-50 text-emerald-800 border border-emerald-200/70",
    to: "/our-work",
  },
  {
    icon: PillarFinancingSvg,
    label: "Window Financing",
    sub: "Quarterly Releases",
    color: "bg-teal-50 text-teal-800 border border-teal-200/70",
    to: "/our-work",
  },
];

const STATS = [
  { value: "Nu. 4.8B+", label: "Sovereign Endowment", sub: "Ring-fenced principal", icon: StatEndowmentSvg },
  { value: "100%", label: "Free Primary Healthcare", sub: "Zero out-of-pocket costs", icon: StatFreeCareSvg },
  { value: "438 + 110", label: "National Essential Medicines and Traditional Medicines", sub: "", icon: StatFormularySvg },
  { value: "20 / 20", label: "Dzongkhags Covered", sub: "205 gewog health units", icon: StatDzongkhagsSvg },
  { value: "1:1", label: "Sovereign Match", sub: "Guaranteed by RGoB", icon: StatMatchSvg },
];

const NEWS = [
  {
    title: "BBS Special Report: BHTF Ensures Unbroken Pharmaceutical Reserves Across Remote Gewogs",
    date: "14 October 2026",
    img: imgBbs,
    to: "/news",
    source: "BBS TV News",
  },
  {
    title: "Annual Seasonal Influenza Vaccination Rollout Achieves 97.4% Target Coverage",
    date: "28 September 2026",
    img: imgVaccineVial,
    to: "/news",
    source: "MOH / BHTF",
  },
  {
    title: "Expansion of Indigenous so-wai rigpa Therapies Across Regional Traditional Hospitals",
    date: "15 September 2026",
    img: imgTraditionalMed,
    to: "/news",
    source: "Traditional Medicine Division",
  },
];

const UPCOMING_EVENTS = [
  {
    month: "NOV",
    day: "11",
    title: "Annual BHTF Day 2026",
    desc: "Commemoration of the Sovereign Healthcare Endowment & Public Accountability Filing.",
    place: "Clock Tower & BHTF Headquarters, Thimphu",
  },
  {
    month: "DEC",
    day: "17",
    title: "National Crowd Fundraising Initiative",
    desc: "Strategic public health mobilization in collaboration with the Royal Securities Exchange of Bhutan (RSEB).",
    place: "RSEB Financial Centre, Thimphu & Nationwide Online",
  },
];

const FIELD_DISPATCHES = [
  {
    img: imgDispensary,
    tag: "Hospital Outpatient Dispensary",
    title: "Essential Medicines Dispensed Free of Charge",
    caption: "Uniformed hospital pharmacists dispense verified pharmaceuticals directly to citizens under royal mandate.",
    badge: "100% Free at Point of Delivery",
  },
  {
    img: imgCubicles,
    tag: "District Hospital Inventory",
    title: "Organized Cubicle Storage & Batch Control",
    caption: "Modular inventory cubicles maintaining zero-stockout levels of essential medicines in district health centers.",
    badge: "Zero Stockout Protocol",
  },
  {
    img: imgCitizen,
    tag: "Universal Healthcare Guarantee",
    title: "No Citizen Billed for Care",
    caption: "A Bhutanese citizen receiving life-saving prescription medicines at the hospital counter without payment.",
    badge: "Sacred Constitutional Trust",
  },
  {
    img: imgCentralStore,
    tag: "Central Medical Store Warehouse",
    title: "Strategic Multi-Month National Reserves",
    caption: "High-capacity pallet racking shielding the Kingdom against international pharmaceutical supply chain interruptions.",
    badge: "National Supply Buffer",
  },
];

function HomePage() {
  const loaderData = Route.useLoaderData();
  const [liveMetrics, setLiveMetrics] = useState<ImpactMetric[]>(loaderData?.liveMetrics || []);
  const [liveNews, setLiveNews] = useState<NewsArticle[]>(loaderData?.liveNews || []);
  const { t, isDzongkha } = useLanguage();

  useEffect(() => {
    getPublicImpactMetrics()
      .then((res) => {
        if (res && res.length > 0) setLiveMetrics(res);
      })
      .catch(() => {});
    getPublicNews()
      .then((res) => {
        if (res && res.length > 0) setLiveNews(res);
      })
      .catch(() => {});
  }, []);

  const customHomeSections = (loaderData?.customPage as { sections?: PageBlockSection[] } | null)?.sections || [];
  const customPillars = customHomeSections.find((s) => s.id === "home-pillars")?.items || [];

  const localizedQuickLinks = [
    {
      icon: PillarMedicinesSvg,
      label: (!isDzongkha && customPillars[0]?.title) || t("ql_essential_meds", "National Essential Medicines"),
      sub: (!isDzongkha && customPillars[0]?.description) || t("ql_essential_meds_sub", "438 Modern Formulations"),
      color: "bg-soft-blue text-primary border border-teal-200/70",
      to: customPillars[0]?.url || "/our-impact",
    },
    {
      icon: PillarVaccineSvg,
      label: (!isDzongkha && customPillars[1]?.title) || t("ql_vaccine_sec", "Vaccine Security"),
      sub: (!isDzongkha && customPillars[1]?.description) || t("ql_vaccine_sec_sub", "100% Childhood & Flu"),
      color: "bg-amber-50 text-amber-800 border border-amber-200/70",
      to: customPillars[1]?.url || "/our-impact",
    },
    {
      icon: PillarTraditionalSvg,
      label: (!isDzongkha && customPillars[2]?.title) || t("ql_traditional_med", "Traditional Medicine"),
      sub: (!isDzongkha && customPillars[2]?.description) || t("ql_traditional_med_sub", "110 so-wai rigpa formulations"),
      color: "bg-soft-green text-[oklch(0.45_0.15_155)] border border-emerald-200/70",
      to: customPillars[2]?.url || "/our-impact",
    },
    {
      icon: PillarAccessSvg,
      label: (!isDzongkha && customPillars[3]?.title) || (isDzongkha ? "ཡོངས་ཁྱབ་ཐོབ་སྐལ།" : "Universal Access"),
      sub: (!isDzongkha && customPillars[3]?.description) || (isDzongkha ? "༡༠༠% རིན་མེད་ཞབས་ཏོག" : "100% Free at Point of Care"),
      color: "bg-emerald-50 text-emerald-800 border border-emerald-200/70",
      to: customPillars[3]?.url || "/our-impact",
    },
    {
      icon: PillarFinancingSvg,
      label: (!isDzongkha && customPillars[4]?.title) || t("ql_window_financing", "Window Financing"),
      sub: (!isDzongkha && customPillars[4]?.description) || (isDzongkha ? "བཞི་དཔྱའི་མ་དངུལ་བཀྲམ་སྤེལ།" : "Quarterly Releases"),
      color: "bg-teal-50 text-teal-800 border border-teal-200/70",
      to: customPillars[4]?.url || "/resources/window-financing",
    },
  ];

  const defaultLocalizedStats = [
    {
      value: "Nu. 4.8B+",
      label: t("stat_sovereign_endowment", "Sovereign Endowment"),
      sub: t("stat_ringfenced", "Ring-fenced principal"),
      icon: StatEndowmentSvg,
    },
    {
      value: "100%",
      label: t("stat_free_healthcare", "Free Primary Healthcare"),
      sub: t("stat_zero_cost", "Zero out-of-pocket costs"),
      icon: StatFreeCareSvg,
    },
    {
      value: "438 + 110",
      label: t("stat_meds_formulations", "National Essential Medicines and Traditional Medicines"),
      sub: "",
      icon: StatFormularySvg,
    },
    {
      value: "20 / 20",
      label: t("stat_dzongkhags_covered", "Dzongkhags Covered"),
      sub: t("stat_phu_units", "205 gewog health units"),
      icon: StatDzongkhagsSvg,
    },
    {
      value: "1:1",
      label: isDzongkha ? "གཞུང་གི་འདྲ་མཉམ་རྒྱབ་སྐྱོར།" : "Sovereign Match",
      sub: isDzongkha ? "འབྲུག་གཞུང་གིས་ཉེན་ལེན་ཡོདཔ།" : "Guaranteed by RGoB",
      icon: StatMatchSvg,
    },
  ];

  // Resolve custom dual-tone icon component from string name
  const resolveMetricIcon = (iconName?: string | null) => {
    switch (iconName) {
      case "HeartPulse":
      case "Heart":
        return StatFreeCareSvg;
      case "Pill":
        return StatFormularySvg;
      case "Syringe":
        return StatFormularySvg;
      case "Users":
      case "MapPin":
        return StatDzongkhagsSvg;
      case "ShieldCheck":
        return StatEndowmentSvg;
      case "Coins":
      case "Landmark":
      case "Building2":
        return StatMatchSvg;
      default:
        return StatEndowmentSvg;
    }
  };

  // Dynamic stats merged from Admin CMS
  const localizedStats = useMemo(() => {
    const activeMetrics = [...liveMetrics]
      .filter((m) => m.isActive !== false)
      .sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0) || a.id - b.id);
    if (activeMetrics.length === 0) return defaultLocalizedStats;

    const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    const metricAliasesByStat = [
      ["sovereign endowment", "endowment corpus", "endowment"],
      ["free primary healthcare", "universal access"],
      ["essential medicines", "traditional medicines", "formulary"],
      ["dzongkhags covered", "dzongkhag", "nationwide reach"],
      ["sovereign match", "government match", "rgob match"],
    ];

    const usedMetricIds = new Set<number>();
    const mappedSlots = defaultLocalizedStats.map((fallback, index) => {
      const aliases = metricAliasesByStat[index] || [normalize(fallback.label)];
      const metric = activeMetrics.find((candidate) => {
        if (usedMetricIds.has(candidate.id)) return false;
        const label = normalize(candidate.label);
        return aliases.some((alias) => label.includes(normalize(alias)));
      });
      if (!metric) return null;
      usedMetricIds.add(metric.id);
      return {
        ...fallback,
        value: metric.value || fallback.value,
        label: isDzongkha ? fallback.label : metric.label || fallback.label,
        sub: isDzongkha ? fallback.sub : metric.description || fallback.sub,
        icon: resolveMetricIcon(metric.icon),
      };
    });

    const extraMetrics = activeMetrics.filter((m) => !usedMetricIds.has(m.id));
    let extraIdx = 0;
    const filled = mappedSlots.map((slot, index) => {
      if (slot) return slot;
      const candidate = extraMetrics[extraIdx++];
      if (candidate) {
        return {
          value: candidate.value,
          label: candidate.label,
          sub: candidate.description || "",
          icon: resolveMetricIcon(candidate.icon),
        };
      }
      return defaultLocalizedStats[index];
    });

    while (extraIdx < extraMetrics.length) {
      const m = extraMetrics[extraIdx++];
      filled.push({
        value: m.value,
        label: m.label,
        sub: m.description || "",
        icon: resolveMetricIcon(m.icon),
      });
    }
    return filled;
  }, [liveMetrics, defaultLocalizedStats, isDzongkha]);

  // Dynamic news merged from Admin CMS
  const effectiveNews = useMemo(() => {
    const resolveNewsImage = (imgUrl?: string | null, idx: number = 0) => {
      if (!imgUrl) return [newsVaccine, newsCommunity, newsReport][idx % 3];
      if (imgUrl.includes("vaccine") || imgUrl.includes("flu")) return newsVaccine;
      if (imgUrl.includes("community") || imgUrl.includes("remote")) return newsCommunity;
      if (imgUrl.includes("report") || imgUrl.includes("annual")) return newsReport;
      if (imgUrl.includes("bbs")) return imgBbs;
      if (imgUrl.includes("traditional")) return imgTraditionalMed;
      if (imgUrl.startsWith("http") || (imgUrl.startsWith("/") && !imgUrl.startsWith("/src/"))) return imgUrl;
      return [newsVaccine, newsCommunity, newsReport][idx % 3];
    };

    if (liveNews && liveNews.length > 0) {
      return liveNews.slice(0, 3).map((item, idx) => ({
        title: item.title,
        date: new Date(item.publishedAt || item.createdAt).toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        img: resolveNewsImage(item.coverImage, idx),
        to: `/news/${item.slug}`,
        source: item.author || "BHTF Communications",
      }));
    }
    return NEWS;
  }, [liveNews]);

  return (
    <div className="bg-background text-foreground">
      {/* 1A. MOBILE & TABLET HERO (< lg): Crisp Portrait + Editorial Copy without Overlapping Face */}
      <section className="lg:hidden relative overflow-hidden border-b border-border bg-gradient-to-b from-[#FAF8F5] via-[#FAF8F5] to-[#F3EFE6]">
        <div className="mx-auto max-w-7xl md:px-6 md:py-10 grid grid-cols-1 md:grid-cols-[1.08fr_0.92fr] md:gap-8 md:items-center">
          {/* Portrait Showcase (Top on mobile, cleanly framed right on tablet) */}
          <div className="order-1 md:order-2 relative w-full aspect-[16/10] sm:aspect-[16/9] md:aspect-[4/3] overflow-hidden md:rounded-3xl md:border-2 md:border-amber-400/35 md:shadow-elevated bg-[#BFA26F]">
            <img
              src={kingPortraitFourth}
              alt="HM the Fourth Druk Gyalpo Jigme Singye Wangchuck"
              width={1200}
              height={850}
              className="w-full h-full object-cover object-[50%_18%]"
            />
            <div className="md:hidden absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#FAF8F5] to-transparent pointer-events-none" />
          </div>

          {/* Left/Bottom Copy Block */}
          <div className="order-2 md:order-1 px-4 sm:px-6 md:px-0 pt-3 pb-8 md:py-0">
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-[1.12] tracking-tight">
              {t("home_hero_title_1", "Building a")} <br className="hidden sm:inline" />
              {t("home_hero_title_2", "Healthier Bhutan")}
            </h1>

            <div className="h-1.5 w-20 bg-amber-500 rounded-full my-4" />

            <p className="text-sm sm:text-base text-slate-900 font-medium leading-relaxed max-w-lg">
              {t(
                "home_hero_desc",
                "The Bhutan Health Trust Fund sustainably finances essential medicines and vaccines to strengthen primary healthcare and protect the well-being of every Bhutanese citizen."
              )}
            </p>

            <div className="mt-5 space-y-1.5 max-w-lg">
              <p className="text-sm sm:text-base font-bold text-slate-900 italic leading-snug">
                {t(
                  "quote_king_text",
                  "“No Bhutanese should ever have to choose between their health and their livelihood.”"
                )}
              </p>
              <div className="flex items-center gap-2 pt-1.5 border-t border-slate-900/15">
                <span className="size-1.5 rounded-full bg-amber-500 shrink-0" />
                <span className="text-xs font-bold text-slate-900">
                  {isDzongkha
                    ? "མི་དབང་འབྲུག་རྒྱལ་བཞི་པ་ འཇིགས་མེད་སེངྒེ་དབང་ཕྱུག་མཆོག"
                    : "HM the Fourth Druk Gyalpo Jigme Singye Wangchuck"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1B. DESKTOP HERO (lg+): Continuous Widescreen King Portrait Background */}
      <section className="hidden lg:flex relative overflow-hidden min-h-[600px] xl:min-h-[680px] items-center border-b border-border bg-[#BFA26F]">
        {/* Full Seamless Portrait Background with His Majesty on the right */}
        <div
          className="absolute inset-0 bg-cover bg-no-repeat bg-right xl:bg-center"
          style={{ backgroundImage: `url(${kingHeroWidescreen})` }}
        />

        {/* Subtle executive light scrim overlay ensuring crisp typography without washing out His Majesty's portrait */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F5]/95 via-[#FAF8F5]/65 to-transparent xl:from-[#FAF8F5]/90 xl:via-[#FAF8F5]/40 xl:to-transparent" />

        <div className="container-page py-16 xl:py-20 relative z-10 w-full">
          {/* Left Column constrained so headline/copy stay clear of His Majesty's portrait */}
          <div className="max-w-lg xl:max-w-xl">
            <h1 className="text-5xl xl:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight">
              {t("home_hero_title_1", "Building a")}<br />{t("home_hero_title_2", "Healthier Bhutan")}
            </h1>

            <div className="h-1.5 w-24 bg-amber-500 rounded-full my-5" />

            <p className="text-base xl:text-lg text-slate-900 font-medium leading-relaxed max-w-lg">
              {t(
                "home_hero_desc",
                "The Bhutan Health Trust Fund sustainably finances essential medicines and vaccines to strengthen primary healthcare and protect the well-being of every Bhutanese citizen."
              )}
            </p>

            {/* Royal Vision Callout - clean typography without box background */}
            <div className="my-5 space-y-1.5 max-w-lg">
              <p className="text-base font-bold text-slate-900 italic leading-snug">
                {t(
                  "quote_king_text",
                  "“No Bhutanese should ever have to choose between their health and their livelihood.”"
                )}
              </p>
              <div className="flex items-center gap-2 pt-1 border-t border-slate-900/15">
                <span className="size-1.5 rounded-full bg-amber-500" />
                <span className="text-xs font-bold text-slate-900">
                  {isDzongkha
                    ? "མི་དབང་འབྲུག་རྒྱལ་བཞི་པ་ འཇིགས་མེད་སེངྒེ་དབང་ཕྱུག་མཆོག"
                    : "HM the Fourth Druk Gyalpo Jigme Singye Wangchuck"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Decorative Architectural Body Canvas (Hero remains untouched above) */}
      <div className="bg-bhutan-lattice pb-4 pt-1">
      {/* 2. QUICK LINKS PILL CARDS (5 Essential Pillars) */}
      <section className="container-page mt-4 lg:-mt-8 relative z-20">
        <div className="bg-white rounded-2xl shadow-elevated p-4 sm:p-6 grid grid-cols-2 sm:grid-cols-6 lg:grid-cols-5 gap-3 sm:gap-4 border border-border relative overflow-hidden">
          {localizedQuickLinks.map((q, idx) => {
            const mobileOddLast = localizedQuickLinks.length % 2 === 1 && idx === localizedQuickLinks.length - 1;
            const tabletSpan = idx < 3 ? "sm:col-span-2" : "sm:col-span-3";
            return (
              <Link
                key={q.label}
                to={q.to}
                className={`group flex flex-col items-center text-center p-3 rounded-xl hover:bg-muted/80 transition ${
                  mobileOddLast ? "col-span-2" : ""
                } ${tabletSpan} lg:col-span-1`}
              >
                <div className={`size-14 rounded-2xl grid place-items-center ${q.color} mb-2.5 group-hover:scale-105 transition shadow-2xs`}>
                  <q.icon className="size-8" />
                </div>
                <div className="text-xs sm:text-sm font-bold text-foreground leading-tight">{q.label}</div>
                <div className="text-[11px] text-muted-foreground mt-0.5 leading-tight">{q.sub}</div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. GRADIENT STATS BAND */}
      <section className="container-page mt-12 sm:mt-16 relative" data-bhtf-section="homepage-stats">
        <SectionEditBadge
          label="Homepage Impact Metrics"
          pageSlug="home"
          sectionId="homepage-stats"
          studioHref="/admin/metrics"
        />
        <div className="bg-gradient-stats rounded-3xl p-5 sm:p-8 xl:p-10 grid grid-cols-2 sm:grid-cols-6 lg:grid-cols-5 gap-5 xl:gap-6 text-white shadow-elevated border border-white/10">
          {localizedStats.map((s, idx) => {
            const mobileOddLast = localizedStats.length % 2 === 1 && idx === localizedStats.length - 1;
            const tabletSpan = localizedStats.length === 5
              ? (idx < 3 ? "sm:col-span-2" : "sm:col-span-3")
              : "sm:col-span-2";
            return (
              <div
                key={s.label}
                className={`flex flex-col items-center text-center xl:flex-row xl:items-center xl:text-left gap-2.5 xl:gap-3.5 ${
                  mobileOddLast ? "col-span-2 sm:justify-start" : ""
                } ${tabletSpan} lg:col-span-1`}
              >
                <div className="size-11 sm:size-12 rounded-2xl bg-white/12 grid place-items-center shrink-0 border border-amber-300/25 shadow-inner">
                  <s.icon className="size-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-lg sm:text-xl xl:text-2xl font-bold leading-tight whitespace-nowrap">{s.value}</div>
                  <div className="text-xs text-white/90 font-medium leading-snug mt-0.5">{s.label}</div>
                  <div className="text-[10px] text-white/65 leading-snug">{s.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3B. AMBIENT BACKGROUND VIDEO SHOWCASE (Below Hero) */}
      <HomeVideoShowcase />

      {/* 4. 3-COLUMN SECTION: NEWS AND EVENTS | ANNOUNCEMENT | PUBLICATIONS */}
      <section className="container-page mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-6 relative" data-bhtf-section="homepage-news">
        {/* Col 1: NEWS AND EVENTS */}
        <div className="bg-white rounded-3xl shadow-card p-5 xl:p-6 border border-border flex flex-col justify-between relative min-w-0">
          <SectionEditBadge
            label="Homepage News & BBS Dispatches"
            pageSlug="home"
            sectionId="homepage-news"
            studioHref="/admin/news"
          />
          <div>
            <div className="flex items-start justify-between gap-2.5 mb-5 pb-3 border-b border-border">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <BadgeNewsSvg className="size-7 shrink-0" />
                <div className="min-w-0">
                  <span className="text-[10px] font-mono font-bold text-emerald-800 uppercase tracking-wider block truncate">
                    Media & Dispatches
                  </span>
                  <h3 className="font-bold text-sm sm:text-[15px] xl:text-base text-primary leading-tight tracking-tight truncate">
                    NEWS AND EVENTS
                  </h3>
                </div>
              </div>
              <Link to="/news" className="text-xs text-emerald-800 font-bold inline-flex items-center gap-1 hover:underline shrink-0 whitespace-nowrap mt-1">
                View All <ArrowRight className="size-3" />
              </Link>
            </div>

            <div className="space-y-4">
              {effectiveNews.map((n) => (
                <Link key={n.title} to={n.to} className="flex gap-3 group cursor-pointer">
                  <div className="size-16 sm:size-20 rounded-xl overflow-hidden shadow-2xs shrink-0 border border-border bg-slate-100">
                    <img src={n.img} alt={n.title} className="size-full object-cover group-hover:scale-105 transition" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold leading-snug group-hover:text-emerald-800 transition line-clamp-2">
                      {n.title}
                    </div>
                    <div className="text-[10px] text-muted-foreground mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-medium">
                      <span className="whitespace-nowrap">{n.date}</span>
                      <span aria-hidden="true">•</span>
                      <span className="text-primary font-semibold">{n.source}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Col 2: ANNOUNCEMENT */}
        <div className="bg-white rounded-3xl shadow-card p-5 xl:p-6 border border-border flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-start justify-between gap-2.5 mb-5 pb-3 border-b border-border">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <BadgeAnnouncementSvg className="size-7 shrink-0" />
                <div className="min-w-0">
                  <span className="text-[10px] font-mono font-bold text-emerald-800 uppercase tracking-wider block truncate">
                    Official Notices
                  </span>
                  <h3 className="font-bold text-sm sm:text-[15px] xl:text-base text-primary leading-tight tracking-tight truncate">
                    ANNOUNCEMENT
                  </h3>
                </div>
              </div>
              <Link to="/news/announcements" className="text-xs text-emerald-800 font-bold inline-flex items-center gap-1 hover:underline shrink-0 whitespace-nowrap mt-1">
                All Notices <ArrowRight className="size-3" />
              </Link>
            </div>

            <div className="space-y-5">
              {UPCOMING_EVENTS.map((e) => (
                <div key={e.title} className="flex gap-3.5 items-start">
                  <div className="rounded-2xl bg-emerald-50 text-emerald-800 grid place-items-center w-14 h-14 shrink-0 leading-none border border-emerald-200/80 shadow-2xs">
                    <div className="text-center">
                      <div className="text-[10px] font-black uppercase tracking-wider">{e.month}</div>
                      <div className="text-xl font-black mt-0.5">{e.day}</div>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-foreground leading-snug">{e.title}</div>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{e.desc}</p>
                    <div className="text-[11px] text-emerald-700 font-semibold mt-1.5 flex items-center gap-1.5">
                      <BadgeLocationPinSvg className="size-3.5 shrink-0" />
                      <span>{e.place}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 p-3 rounded-xl bg-soft-blue text-xs text-primary font-medium border border-primary/20">
            Commemorating 26 years of universal primary healthcare financing.
          </div>
        </div>

        {/* Col 3: VACANCIES */}
        <div className="bg-white rounded-3xl shadow-card p-5 xl:p-6 border border-border flex flex-col justify-between min-w-0 md:col-span-2 lg:col-span-1">
          <div>
            <div className="flex items-start justify-between gap-2.5 mb-5 pb-3 border-b border-border">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <BadgeCareerSvg className="size-7 shrink-0" />
                <div className="min-w-0">
                  <span className="text-[10px] font-mono font-bold text-emerald-800 uppercase tracking-wider block truncate">
                    Official Recruitment
                  </span>
                  <h3 className="font-bold text-sm sm:text-[15px] xl:text-base text-primary leading-tight tracking-tight truncate">
                    VACANCIES
                  </h3>
                </div>
              </div>
              <Link to="/news/careers" className="text-xs text-emerald-800 font-bold inline-flex items-center gap-1 hover:underline shrink-0 whitespace-nowrap mt-1">
                View All <ArrowRight className="size-3" />
              </Link>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                  <BadgeCareerSvg className="size-4" />
                  <span>Current Openings</span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  There are currently no active vacancies or open consultancy tenders. All upcoming career opportunities, recruitment announcements, and terms of reference will be published here and advertised in national media.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <Link
              to="/news/careers"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-primary text-xs font-bold transition text-center"
            >
              <span>View Career Notices</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. AUTHENTIC PHOTO FIELD DISPATCHES */}
      <section className="container-page mt-16 sm:mt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-primary">
              Field Operations & Nationwide Healthcare Logistics
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FIELD_DISPATCHES.map((d) => (
            <div
              key={d.title}
              className="bg-white rounded-3xl overflow-hidden border border-border shadow-card flex flex-col group hover:shadow-elevated transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={d.img}
                  alt={d.title}
                  className="size-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h4 className="text-sm font-bold text-primary leading-snug group-hover:text-emerald-800 transition">
                    {d.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    {d.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. TRADITIONAL MEDICINE & THERAPIES (SO-WAI RIGPA) SHOWCASE */}
      <section className="container-page mt-16 sm:mt-20 mb-16">
        <div className="relative overflow-hidden rounded-3xl bg-soft-green/70 border border-[oklch(0.85_0.08_155)] p-6 sm:p-10 lg:p-12 grid lg:grid-cols-[1.2fr_1fr] gap-8 items-center shadow-card">
          <BhutanKnotWatermark className="size-44 text-emerald-900/[0.06] absolute -left-8 -bottom-8 pointer-events-none" />
          <div className="space-y-4">
            <h3 className="text-2xl sm:text-3xl font-bold text-primary">
              Preserving Bhutan’s Sacred Healing Heritage: 110 Traditional Formulations
            </h3>
            <p className="text-sm text-foreground/80 leading-relaxed">
              In accordance with Royal Charter mandate, BHTF finances not only modern pharmaceuticals but also 110 essential
              traditional medicines (so-wai rigpa) manufactured at the National Traditional Medicine Hospital in Thimphu.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                { title: "110 Formulations", desc: "Herbal pills, powders, decoctions, and mineral remedies." },
                { title: "Traditional Therapies", desc: "Chulum herbal baths, Lang-dug herbal steam, and Dug-pob." },
                { title: "20 Dzongkhags Reach", desc: "Dispensed at traditional units in all district hospitals." },
                { title: "100% Free Access", desc: "Zero patient billing for authentic indigenous healthcare." },
              ].map((item, idx) => (
                <div key={item.title} className="p-3.5 rounded-2xl bg-white/95 border border-[oklch(0.85_0.08_155)] shadow-2xs flex items-start gap-2.5">
                  <TradFeatureSvg variant={idx as 0 | 1 | 2 | 3} className="size-7 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-primary">{item.title}</div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-elevated border border-white aspect-[4/3] bg-white">
            <img
              src={imgTraditionalMed}
              alt="Traditional Bhutanese Medicines and Therapies (so-wai rigpa)"
              className="size-full object-cover"
            />
            <div className="absolute bottom-3 left-3 right-3 bg-black/60 backdrop-blur-md rounded-xl p-2 text-white text-[11px] text-center font-medium">
              Authentic so-wai rigpa essential traditional medications financed by BHTF
            </div>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
