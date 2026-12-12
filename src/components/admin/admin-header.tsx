import { Menu, ExternalLink, Sparkles } from "lucide-react";
import { useLocation, Link } from "@tanstack/react-router";

const routeTitles: Record<string, { title: string; subtitle: string }> = {
  "/admin/dashboard": {
    title: "Dashboard",
    subtitle: "A summary of donations, inquiries and site activity.",
  },
  "/admin/donations": {
    title: "Donations",
    subtitle: "Review contributions, verify payments and manage receipts.",
  },
  "/admin/inquiries": {
    title: "Inquiries",
    subtitle: "Review public questions and record follow-up.",
  },
  "/admin/subscribers": {
    title: "Subscribers",
    subtitle: "Manage newsletter subscriptions and consent status.",
  },
  "/admin/programs": {
    title: "Impact & Commodities",
    subtitle: "Manage the 438 essential medicines, 110 so-wai rigpa formulations & vaccine programmes.",
  },
  "/admin/news": {
    title: "News, Events & Notices",
    subtitle: "Publish press releases, vaccine campaigns, and institutional announcements.",
  },
  "/admin/reports": {
    title: "Reports & Audits",
    subtitle: "Upload annual reports, financial reports, RAA audited statements, and publications.",
  },
  "/admin/policies": {
    title: "Policies & Charters",
    subtitle: "Manage foundational charters, procurement guidelines, and ethics policies.",
  },
  "/admin/trustees": {
    title: "Board & AMC Directory",
    subtitle: "Manage Board of Directors, Asset Management Committee members, bios & portraits.",
  },
  "/admin/faqs": {
    title: "FAQs",
    subtitle:
      "Manage public guidance on donations, medicine access, and healthcare programs.",
  },
  "/admin/metrics": {
    title: "Homepage Stats (5)",
    subtitle: "Control the 5 official impact statistics displayed on the public Homepage.",
  },
  "/admin/milestones": {
    title: "Our Story Timeline",
    subtitle:
      "Curate institutional history, Royal Charter milestones, and endowment progress.",
  },
  "/admin/settings": {
    title: "Site & Contact Settings",
    subtitle: "Manage Lower Motithang address, phones, WhatsApp, payment options & social links.",
  },
  "/admin/pages": {
    title: "All Pages & Managers",
    subtitle: "Browse every public page, edit its content blocks, or jump to its data manager.",
  },
  "/admin/page-editor": {
    title: "Visual Page Editor",
    subtitle: "Edit page titles, SEO descriptions & sections, preview and publish live.",
  },
  "/admin/procurement": {
    title: "Vacancies & Tenders",
    subtitle:
      "Manage open vacancies, procurement tenders & Window Financing workflow steps.",
  },
  "/admin/gallery": {
    title: "Gallery",
    subtitle:
      "High-resolution photo journalism from all 20 Dzongkhags and alpine logistics hubs.",
  },
  "/admin/videos": {
    title: "Videos",
    subtitle:
      "National documentary broadcasts, Royal address streams & health campaign video library.",
  },
  "/admin/memberships": { title: "Membership applications", subtitle: "Review and track membership submissions." },
  "/admin/audit-logs": { title: "Audit logs", subtitle: "Review administrator actions and system events." },
  "/admin/users": { title: "Users & roles", subtitle: "Manage administrator accounts and access." },
  "/admin/setup": { title: "Initial setup", subtitle: "Create the first administrator account." },
};

export function AdminHeader({ onToggleMenu }: { onToggleMenu: () => void }) {
  const location = useLocation();
  const currentRoute = routeTitles[location.pathname] || {
    title: "Admin Portal",
    subtitle: "Bhutan Health Trust Fund Official Management System",
  };

  return (
    <header className="min-h-16 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-3 sm:px-8 py-2 flex items-center justify-between gap-2 sticky top-0 z-30 shadow-xs">
      <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
        <button
          type="button"
          onClick={onToggleMenu}
          aria-label="Toggle admin navigation menu"
          className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition cursor-pointer shrink-0 min-h-[40px] min-w-[40px] grid place-items-center"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-sm sm:text-base font-extrabold text-slate-900 tracking-tight truncate">
              {currentRoute.title}
            </h1>
          </div>
          <p className="text-xs text-slate-500 hidden md:block truncate">{currentRoute.subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        <Link
          to="/admin/pages"
          className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold px-2.5 sm:px-3.5 py-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white shadow-xs transition-all active:scale-95 whitespace-nowrap"
          title="Open pages and page editor"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden min-[400px]:inline">Pages & Editor</span>
          <span className="min-[400px]:hidden">Pages</span>
        </Link>

        <Link
          to="/"
          target="_blank"
          aria-label="Open Public Site in new tab"
          className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 sm:px-3 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition whitespace-nowrap"
        >
          <ExternalLink className="h-3.5 w-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Public Site ↗</span>
        </Link>
      </div>
    </header>
  );
}
