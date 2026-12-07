import type { PageBlockSection } from "./schema";

export interface DefaultPageDef {
  slug: string;
  title: string;
  metaDescription: string;
  isSystemPage: boolean;
  sections: PageBlockSection[];
}

export const PAGE_DATA_MANAGERS: Record<string, Array<{ label: string; href: string }>> = {
  home: [
    { label: "Impact metrics", href: "/admin/metrics" },
    { label: "News & events", href: "/admin/news" },
    { label: "Settings", href: "/admin/settings" },
  ],
  about: [
    { label: "Board & AMC", href: "/admin/trustees" },
    { label: "Our Story timeline", href: "/admin/milestones" },
  ],
  "about-organization": [{ label: "Board & AMC", href: "/admin/trustees" }],
  "about-trustees": [{ label: "Board directory", href: "/admin/trustees" }],
  "about-committees": [{ label: "AMC members", href: "/admin/trustees" }],
  "about-secretariat": [{ label: "Contact settings", href: "/admin/settings" }],
  "our-story": [{ label: "Timeline milestones", href: "/admin/milestones" }],
  "our-impact": [
    { label: "Programs", href: "/admin/programs" },
    { label: "Impact metrics", href: "/admin/metrics" },
    { label: "Procurement", href: "/admin/procurement" },
  ],
  "our-work": [
    { label: "Programs", href: "/admin/programs" },
    { label: "Impact metrics", href: "/admin/metrics" },
    { label: "Procurement", href: "/admin/procurement" },
  ],
  reports: [{ label: "Reports & audits", href: "/admin/reports" }],
  policies: [{ label: "Policies", href: "/admin/policies" }],
  contact: [
    { label: "FAQs", href: "/admin/faqs" },
    { label: "Inquiries", href: "/admin/inquiries" },
    { label: "Contact settings", href: "/admin/settings" },
  ],
  news: [
    { label: "News & events", href: "/admin/news" },
    { label: "Gallery", href: "/admin/gallery" },
    { label: "Videos", href: "/admin/videos" },
  ],
  "news-events": [{ label: "Events & news", href: "/admin/news" }],
  "news-announcements": [{ label: "Announcements", href: "/admin/news" }],
  "news-careers": [{ label: "Vacancies & tenders", href: "/admin/procurement" }],
  resources: [{ label: "Reports & documents", href: "/admin/reports" }],
  "resources-annual-reports": [{ label: "Annual reports", href: "/admin/reports" }],
  "resources-financial-reports": [{ label: "Financial reports", href: "/admin/reports" }],
  "resources-audit-reports": [{ label: "Audit reports", href: "/admin/reports" }],
  "resources-other-publications": [{ label: "Publications", href: "/admin/reports" }],
  "resources-advocacy": [{ label: "Advocacy documents", href: "/admin/reports" }],
  "window-financing": [{ label: "Procurement steps", href: "/admin/procurement" }],
  "resources-window-financing": [{ label: "Procurement steps", href: "/admin/procurement" }],
  "membership-institutional": [{ label: "Applications", href: "/admin/memberships" }],
  "membership-individual": [{ label: "Applications", href: "/admin/memberships" }],
  donate: [
    { label: "Donations", href: "/admin/donations" },
    { label: "Payment settings", href: "/admin/settings" },
  ],
  "get-involved": [
    { label: "Donations", href: "/admin/donations" },
    { label: "Memberships", href: "/admin/memberships" },
  ],
  "track-donation": [{ label: "Donations ledger", href: "/admin/donations" }],
};

export function getPublicPathForSlug(slug: string, isCore = true): string {
  if (slug === "home") return "/";
  if (slug === "about-organization") return "/about/organization";
  if (slug === "about-trustees") return "/about/trustees";
  if (slug === "about-committees") return "/about/committees";
  if (slug === "about-secretariat") return "/about/secretariat";
  if (slug === "our-impact" || slug === "our-work") return "/our-impact";
  if (slug === "window-financing" || slug === "resources-window-financing")
    return "/resources/window-financing";
  if (slug === "membership-institutional") return "/membership/institutional";
  if (slug === "membership-individual") return "/membership/individual";
  if (slug === "resources") return "/resources";
  if (slug === "donate") return "/donate";
  if (isCore && slug.startsWith("news-")) return `/news/${slug.slice(5)}`;
  if (isCore && slug.startsWith("resources-")) return `/resources/${slug.slice(10)}`;
  if (isCore) return `/${slug}`;
  return `/p/${slug}`;
}

export const defaultCorePages: DefaultPageDef[] = [
  {
    slug: "home",
    title: "Home Page",
    metaDescription:
      "Bhutan Health Trust Fund sustainably finances essential medicines and vaccines for every Bhutanese citizen across all 20 Dzongkhags.",
    isSystemPage: true,
    sections: [
      {
        id: "home-pillars",
        type: "feature_cards",
        order: 1,
        isVisible: true,
        title: "Five Core Health Financing Pillars",
        subtitle: "Uninterrupted primary healthcare commodities secured across Bhutan.",
        bgVariant: "white",
        padding: "normal",
        items: [
          {
            title: "National Essential Medicines",
            description: "438 Modern Formulations",
            icon: "Pill",
            url: "/our-impact",
          },
          {
            title: "Vaccine Security",
            description: "100% Childhood & Flu",
            icon: "Syringe",
            url: "/our-impact",
          },
          {
            title: "Traditional Medicine",
            description: "110 so-wai rigpa formulations",
            icon: "Sparkles",
            url: "/our-impact",
          },
          {
            title: "Universal Access",
            description: "100% Free at Point of Care",
            icon: "ShieldCheck",
            url: "/our-impact",
          },
          {
            title: "Window Financing",
            description: "Quarterly Releases",
            icon: "Coins",
            url: "/resources/window-financing",
          },
        ],
      },
      {
        id: "home-stats",
        type: "stats",
        order: 2,
        isVisible: true,
        title: "Sovereign Health Security Metrics",
        subtitle: "Verified nationwide coverage across all 20 Dzongkhags",
        bgVariant: "emerald",
        padding: "normal",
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
            description: "",
            icon: "Pill",
          },
          {
            value: "20 / 20",
            title: "Dzongkhags Covered",
            description: "205 gewog health units",
            icon: "Users",
          },
          {
            value: "1:1",
            title: "Sovereign Match",
            description: "Guaranteed by RGoB",
            icon: "Building2",
          },
        ],
      },
    ],
  },
  {
    slug: "about",
    title: "About Us",
    metaDescription:
      "Official profile of the Bhutan Health Trust Fund (BHTF), established under Royal Charter to sustain free primary healthcare, essential medicines, and vaccines in Bhutan.",
    isSystemPage: true,
    sections: [
      {
        id: "about-narrative",
        type: "rich_text",
        order: 1,
        isVisible: true,
        title: "About the Bhutan Health Trust Fund",
        subtitle:
          "The Bhutan Health Trust Fund (BHTF) is a symbol of compassion, shared responsibility and Bhutan’s enduring commitment to the health and well-being of its people. Inspired by the vision of His Majesty the Fourth Druk Gyalpo, Jigme Singye Wangchuck, the Fund was established to help sustain Bhutan’s free primary healthcare service and ensure that essential medicines and vaccines remain accessible to all.",
        content: `The Bhutan Health Trust Fund (BHTF) is a symbol of compassion, shared responsibility and Bhutan’s enduring commitment to the health and well-being of its people. Inspired by the vision of His Majesty the Fourth Druk Gyalpo, Jigme Singye Wangchuck, the Fund was established to help sustain Bhutan’s free primary healthcare service and ensure that essential medicines and vaccines remain accessible to all. It was officially launched on 12 May 1998 at the World Health Organization headquarters in Geneva, and received its formal legal foundation through the Royal Charter issued on 3 August 2000. Since 2018, the Fund has become a self-independent autonomous agency and continues to uphold a simple yet profound mission to protect lives and safeguard the health of present and future generations.

Over the past two decades, the Bhutan Health Trust Fund has grown into a vital pillar of sustainable healthcare financing in Bhutan. Beginning with support for vaccines, the Fund expanded its assistance to include essential medicines in 2014. Today, it supports the procurement of 438 national essential medicines, 110 traditional medicines and four key vaccines, with an annual commitment of approximately Nu. 600 million. To date, the Fund has disbursed Nu. 4.3 billion towards essential medicines and vaccines, helping strengthen the delivery of free primary healthcare services across the country. Behind these figures are countless lives touched, families supported and communities given greater peace of mind through access to essential healthcare.

The spirit of collective care has always been at the heart of the Fund. In 2002, the “Move for Health” initiative, led by the then Health Minister, Lyonpo Sangay Ngedup, brought people together through a remarkable journey from Trashigang to Thimphu. Raising nearly USD 2 million, the initiative demonstrated how the compassion, generosity and determination of individuals and communities can contribute to a healthier nation. This legacy of shared responsibility continues to inspire the Fund’s work today.

With the support of the Royal Government of Bhutan, development partners, institutions, businesses and generous individuals, the Bhutan Health Trust Fund continues to build a sustainable foundation for essential healthcare. Every contribution represents more than financial support; it is an investment in human life, dignity and the well-being of future generations. Guided by the values of accountability, sustainability and service, the Fund remains committed to ensuring that no one is left behind in accessing essential medicines and vaccines. Its story is ultimately a story of a nation caring for its people, united by the belief that a healthy population is the foundation of a happy and thriving Bhutan.`,
        bgVariant: "white",
        padding: "normal",
      },
      {
        id: "about-tenets",
        type: "feature_cards",
        order: 2,
        isVisible: true,
        title: "Our Mandate, Vision & Mission",
        subtitle: "Core constitutional principles guiding BHTF.",
        bgVariant: "warm",
        padding: "normal",
        items: [
          {
            title: "Our Mandate",
            description:
              "To ensure sustainable financing for essential medicines and vaccines through prudent fund management and responsible investment.",
            icon: "Target",
          },
          {
            title: "Our Vision",
            description:
              "A Bhutan where every citizen has uninterrupted access to essential medicines and vaccines, now and for generations to come.",
            icon: "Eye",
          },
          {
            title: "Our Mission",
            description:
              "To mobilise, invest, and prudently manage a dedicated health endowment to generate sustainable income for financing essential medicines, vaccines, and related health supplies.",
            icon: "Heart",
          },
        ],
      },
    ],
  },
  {
    slug: "about-organization",
    title: "Organogram",
    metaDescription:
      "Official Organizational Chart, Governance Framework, and 70–20–10 Operating Model of the Bhutan Health Trust Fund.",
    isSystemPage: true,
    sections: [
      {
        id: "org-organogram",
        type: "feature_cards",
        order: 1,
        isVisible: true,
        title: "Official Organizational Chart",
        subtitle:
          "Hierarchical governance from the Board of Directors and Asset Management Committee to the Secretariat and its four operational divisions.",
        bgVariant: "white",
        padding: "normal",
        items: [
          {
            title: "Board of Directors",
            description: "High-level governance",
            value: "8 members",
            url: "/about/trustees",
          },
          {
            title: "Asset Management Committee",
            description: "Specialized Advisory Sub-committee",
            value: "4 members",
            url: "/about/committees",
          },
          {
            title: "Director",
            description: "Member Secretary & Executive Head",
            value: "Dr. Gyambo Sithey, PhD",
            url: "/about/secretariat",
          },
          { title: "Investment Management Division" },
          { title: "Administration & Finance Division" },
          { title: "Programme Division" },
          { title: "Monitoring & Evaluation Division" },
        ],
      },
      {
        id: "governance-framework",
        type: "rich_text",
        order: 2,
        isVisible: true,
        title: "Governance Framework",
        content:
          "The Bhutan Health Trust Fund (BHTF) operates under the guidance of the Board of Directors, headed by a Chairperson. The Board provides strategic direction and ensures effective governance, accountability and the long-term sustainability of the Fund. To strengthen financial stewardship and investment oversight, the Board appoints an Asset Management Committee (AMC), which supports the responsible management of the Fund’s assets in line with its mandate and objectives. Together, the Board and the AMC play an important role in safeguarding the Fund’s resources to ensure the continued availability of essential medicines and vaccines for the people of Bhutan.",
        bgVariant: "white",
        padding: "normal",
      },
      {
        id: "investment-operating-model",
        type: "stats",
        order: 3,
        isVisible: true,
        title: "The 70–20–10 Operating Model",
        subtitle: "Investment Strategy Statement",
        content:
          "As per the Investment Strategy Statement, the Bhutan Health Trust Fund follows a 70–20–10 operating model to ensure the sustainable financing of national essential medicines and vaccines in Bhutan.",
        bgVariant: "warm",
        padding: "normal",
        items: [
          {
            title: "Essential medicines and vaccines",
            value: "70%",
            description: "Funds national essential medicines and vaccines.",
          },
          {
            title: "Capital reinvestment",
            value: "20%",
            description: "Is reinvested to support capital growth.",
          },
          {
            title: "Operating expenses",
            value: "10%",
            description: "Covers operating expenses.",
          },
        ],
      },
    ],
  },
  {
    slug: "about-trustees",
    title: "Board of Directors",
    metaDescription:
      "Official directory of the Board of Directors of the Bhutan Health Trust Fund, ministerial leadership, and fiduciary governance.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "about-committees",
    title: "Asset Management Committee",
    metaDescription:
      "Official directory and mandate of the BHTF Asset Management Committee (AMC) and its members.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "about-secretariat",
    title: "Secretariat",
    metaDescription:
      "Bhutan Health Trust Fund Secretariat leadership, divisions, and personnel directory.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "our-story",
    title: "Our Story & Milestones",
    metaDescription:
      "The founding chronicle and 26-year timeline of the Bhutan Health Trust Fund (BHTF) from its 1998 launch to nationwide healthcare financing.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "our-impact",
    title: "Our Impact & Commodities",
    metaDescription:
      "438 Essential Modern Medicines, 110 so-wai rigpa Traditional Formulations, and 4 Key Routine Vaccines financed across all 20 Dzongkhags.",
    isSystemPage: true,
    sections: [
      {
        id: "today-impact-summary",
        type: "stats",
        order: 1,
        isVisible: true,
        title: "Healthcare impact at a glance",
        subtitle:
          "Through prudent financial management, the Fund continues supply of national essential medicines and vaccines and strengthens the long-term sustainability of primary healthcare financing for the people of Bhutan.",
        bgVariant: "white",
        padding: "normal",
        items: [
          { value: "438", title: "Essential medicines", description: "National Essential Drugs List" },
          { value: "110", title: "Traditional formulations", description: "Indigenous so-wai rigpa therapies" },
          { value: "4", title: "Routine vaccine programmes", description: "Childhood & seasonal influenza" },
          { value: "20", title: "Dzongkhags served", description: "Across 205 gewog health units" },
        ],
      },
    ],
  },
  {
    slug: "our-work",
    title: "Our Impact (Legacy Alias)",
    metaDescription:
      "438 Essential Modern Medicines, 110 so-wai rigpa Traditional Formulations, and 4 Key Routine Vaccines financed across all 20 Dzongkhags.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "resources",
    title: "Resources & Publications",
    metaDescription:
      "Official statutory archive, annual reports, financial statements, audit reports, and publications of the Bhutan Health Trust Fund.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "resources-annual-reports",
    title: "Resources: Annual Reports",
    metaDescription: "Certified annual reports of the Bhutan Health Trust Fund.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "resources-financial-reports",
    title: "Resources: Financial Reports",
    metaDescription: "Audited financial statements and fiscal disclosures of BHTF.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "resources-audit-reports",
    title: "Resources: Audit Reports",
    metaDescription: "Royal Audit Authority (RAA) certified statutory audit statements.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "resources-other-publications",
    title: "Resources: Other Publications",
    metaDescription: "Research papers, policy briefs, and institutional publications.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "resources-advocacy",
    title: "Resources: Advocacy & Outreach",
    metaDescription: "Official advocacy materials and healthcare outreach documents.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "window-financing",
    title: "Resources: Window Financing",
    metaDescription:
      "Quarterly commodity requisition mechanism and disbursement protocol for essential medicines and vaccines.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "resources-window-financing",
    title: "Resources: Window Financing Alias",
    metaDescription: "Quarterly commodity disbursement SOPs and guidelines.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "news",
    title: "News & Events",
    metaDescription:
      "Latest news, announcements, press releases, and events from the Bhutan Health Trust Fund.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "news-events",
    title: "News: Events Calendar",
    metaDescription: "Official BHTF calendar of commemorative events and health symposia.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "news-announcements",
    title: "News: Announcements",
    metaDescription: "Official notices, board circulars, and public advisories from BHTF.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "news-careers",
    title: "News: Vacancies & Procurement",
    metaDescription: "Employment opportunities, vacancies, and procurement tenders at BHTF.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "membership-institutional",
    title: "Join Membership: Institutional",
    metaDescription: "Apply for institutional membership with the Bhutan Health Trust Fund.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "membership-individual",
    title: "Join Membership: Individual",
    metaDescription: "Apply for individual membership with the Bhutan Health Trust Fund.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "donate",
    title: "Donate & Support",
    metaDescription:
      "Sustain universal free primary healthcare for Bhutan by contributing to the BHTF endowment.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "get-involved",
    title: "Get Involved & Donate",
    metaDescription:
      "Support essential medicines and vaccines across Bhutan through endowment contributions.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "track-donation",
    title: "Track Donation",
    metaDescription:
      "Verify your contribution ledger status and download your DRC Tax Exemption receipt.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "reports",
    title: "Reports Archive",
    metaDescription:
      "Official annual reports, RAA audited financial statements, and governance publications.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "policies",
    title: "Governance & Policies",
    metaDescription:
      "Royal Charter bylaws, procurement ethics, investment policy, and whistleblower protections.",
    isSystemPage: true,
    sections: [],
  },
  {
    slug: "contact",
    title: "Contact Us",
    metaDescription:
      "BHTF Secretariat at Lower Motithang, Thori Lam, Thimphu (02-338636 / 338637 / 77348083, bhtf@bhtf.bt).",
    isSystemPage: true,
    sections: [],
  },
];
