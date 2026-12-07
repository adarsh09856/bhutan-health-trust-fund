import {
  Sparkles,
  BarChart3,
  FileText,
  Grid,
  Quote,
  Video,
  HelpCircle,
  Megaphone,
} from "lucide-react";
import type { PageBlockSection } from "@/lib/db/schema";

export interface BlockMeta {
  type: PageBlockSection["type"];
  name: string;
  description: string;
  icon: any;
  defaultData: Omit<PageBlockSection, "id" | "order">;
}

export const BLOCK_REGISTRY: BlockMeta[] = [
  {
    type: "hero",
    name: "Hero Banner",
    description: "Grand royal hero banner with Dzongkha subline, badge, and dual CTA action buttons.",
    icon: Sparkles,
    defaultData: {
      type: "hero",
      title: "Healthy People. Stronger Bhutan.",
      subtitle: "Sovereign healthcare financing guaranteeing essential medicines and vaccines.",
      dzongkhaText: "མི་སེར་གཟུགས་ཁམས་བཟང་པོ་དང་ རྒྱལ་ཁབ་སྟོབས་ཤུགས་ཅན།",
      badge: "Royal Charter Statutory Fund",
      bgVariant: "light",
      padding: "normal",
      isVisible: true,
      primaryCtaText: "Contribute to Corpus",
      primaryCtaUrl: "/get-involved",
      secondaryCtaText: "Learn More",
      secondaryCtaUrl: "/our-impact",
    },
  },
  {
    type: "stats",
    name: "Impact Stat Counters",
    description: "High-impact verified national metrics with numeric highlights, icons, and descriptions.",
    icon: BarChart3,
    defaultData: {
      type: "stats",
      title: "National Health Security Metrics",
      subtitle: "Verified statutory impact across all 20 Dzongkhags",
      bgVariant: "warm",
      padding: "normal",
      isVisible: true,
      items: [
        {
          value: "Nu. 4.8B+",
          title: "Sovereign Endowment",
          description: "Ring-fenced principal",
          icon: "ShieldCheck",
        },
        {
          value: "100%",
          title: "Free Primary Healthcare",
          description: "Zero out-of-pocket costs",
          icon: "Heart",
        },
        {
          value: "438 + 110",
          title: "National Essential Medicines and Traditional Medicines",
          description: "438 Modern & 110 so-wai rigpa formulations",
          icon: "Pill",
        },
        {
          value: "20 / 20",
          title: "Dzongkhags Covered",
          description: "205 gewog health units",
          icon: "Users",
        },
      ],
    },
  },
  {
    type: "feature_cards",
    name: "Feature / Program Cards",
    description: "Multi-column grid showcasing healthcare commodity streams, pillars, or services.",
    icon: Grid,
    defaultData: {
      type: "feature_cards",
      title: "Healthcare Financing Streams",
      subtitle: "Uninterrupted medical supply lines secured by the Trust Fund",
      bgVariant: "white",
      padding: "normal",
      isVisible: true,
      items: [
        {
          title: "438 Essential & 110 Traditional Medicines",
          description: "Zero-stockout modern and so-wai rigpa healthcare formulary across Bhutan.",
          badge: "Primary Formulary",
          icon: "Pill",
          url: "/our-impact",
        },
        {
          title: "Universal Routine Vaccines (4 Antigens)",
          description: "Pentavalent, PCV, HPV, and seasonal influenza vaccines nationwide.",
          badge: "Immunization",
          icon: "Syringe",
          url: "/our-impact",
        },
        {
          title: "Window Financing Releases",
          description: "Quarterly endowment releases sustaining uninterrupted primary healthcare across 205 gewog health units.",
          badge: "Quarterly Releases",
          icon: "Coins",
          url: "/resources/window-financing",
        },
      ],
    },
  },
  {
    type: "royal_decree",
    name: "Royal Decree / Quote Callout",
    description: "Sovereign royal decree card with golden borders, Dzongkha insignia, and royal attribution.",
    icon: Quote,
    defaultData: {
      type: "royal_decree",
      title: "The Royal Mandate of Sustainable Healthcare",
      subtitle: "His Majesty The King of Bhutan",
      dzongkhaText: "རྒྱལ་པོའི་བཀའ་ཤོག",
      content:
        "No citizen of Bhutan should ever suffer or be deprived of life-saving medical care due to lack of essential drugs or vaccines. The Bhutan Health Trust Fund stands as a sacred trust of self-reliance for generations to come.",
      badge: "Royal Charter",
      bgVariant: "gold",
      padding: "normal",
      isVisible: true,
    },
  },
  {
    type: "rich_text",
    name: "Rich Text & Mission",
    description: "Editorial text block for institutional statements, background history, and policy briefs.",
    icon: FileText,
    defaultData: {
      type: "rich_text",
      title: "Autonomous Statutory Mandate",
      subtitle: "Ring-Fenced Health Procurement Power",
      content:
        "The Bhutan Health Trust Fund operates under the highest fiduciary benchmarks in the Kingdom. Governed by an eminent Board of Directors and audited annually by the Royal Audit Authority, all operational yields are ring-fenced exclusively for primary healthcare commodities.",
      bgVariant: "warm",
      padding: "normal",
      isVisible: true,
    },
  },
  {
    type: "accordion_faq",
    name: "FAQ Accordion",
    description: "Interactive collapsible question and answer section for citizen clarity.",
    icon: HelpCircle,
    defaultData: {
      type: "accordion_faq",
      title: "Frequently Asked Questions",
      subtitle: "Clear answers on governance, donations, and healthcare disbursements",
      bgVariant: "white",
      padding: "normal",
      isVisible: true,
      items: [
        {
          question: "How is my donation protected in the endowment?",
          answer:
            "Every Ngultrum donated by citizens and international well-wishers is deposited directly into the permanent sovereign endowment corpus to fund essential healthcare.",
        },
        {
          question: "Is the principal corpus ever spent?",
          answer:
            "No. Under Royal Charter, the capital corpus is ring-fenced in perpetuity. Only the audited annual return on investment is disbursed to purchase essential drugs and vaccines.",
        },
        {
          question: "How are medicines distributed to remote Dzongkhags?",
          answer:
            "BHTF finances procurement through quarterly Window Financing releases, supporting uninterrupted supply lines to all 205 Gewog health units across 20 Dzongkhags.",
        },
      ],
    },
  },
  {
    type: "cta_banner",
    name: "Sovereign Endowment Action Banner",
    description: "High-converting action ribbon with healthcare endowment messaging and direct action button.",
    icon: Megaphone,
    defaultData: {
      type: "cta_banner",
      title: "Sustain Bhutan's Free Healthcare Endowment",
      subtitle:
        "Strengthen Bhutan's perpetual sovereign health buffer. 100% of your contribution is ring-fenced for life-saving medicines and vaccines.",
      badge: "Sovereign Healthcare Guarantee",
      bgVariant: "emerald",
      padding: "normal",
      isVisible: true,
      primaryCtaText: "Contribute to Corpus",
      primaryCtaUrl: "/get-involved",
      secondaryCtaText: "Track Donation Reference",
      secondaryCtaUrl: "/track-donation",
    },
  },
  {
    type: "interactive_tools",
    name: "Interactive Sovereign Portals",
    description: "Interactive tools including 20 Dzongkhags Explorer and Commodities Pipeline.",
    icon: Sparkles,
    defaultData: {
      type: "interactive_tools",
      title: "National Health District Coverage & Portals",
      subtitle: "Explore national health commodity supply chains and all 20 Dzongkhags cold-chain coverage.",
      badge: "Interactive Portals & Simulations",
      bgVariant: "white",
      padding: "normal",
      isVisible: true,
    },
  },
];
