import { Link, useLocation } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Newspaper,
  FileText,
  ShieldCheck,
  HeartHandshake,
  Mail,
  Users,
  Activity,
  ExternalLink,
  LogOut,
  Sparkles,
  ChevronRight,
  Landmark,
  ShieldAlert,
  HelpCircle,
  BarChart3,
  History,
  Sliders,
  Scale,
  UserCheck,
  Camera,
  Video,
  Layers,
} from "lucide-react";
import { useAdminAuth } from "@/lib/admin-auth";
import { getDashboardAnalytics } from "@/lib/api/admin.functions";
import logo from "@/assets/bhtf/bhtf_emblem.png";

interface NavGroup {
  groupName: string;
  badge?: string;
  items: Array<{
    to: string;
    label: string;
    icon: any;
    badgeKey?: "pendingDonations" | "unreadInquiries" | "pendingMembershipsCount";
  }>;
}

const navGroups: NavGroup[] = [
  {
    groupName: "Overview & Engagement",
    items: [
      { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
      {
        to: "/admin/donations",
        label: "Donations",
        icon: HeartHandshake,
        badgeKey: "pendingDonations",
      },
      {
        to: "/admin/memberships",
        label: "Memberships",
        icon: UserCheck,
        badgeKey: "pendingMembershipsCount",
      },
      {
        to: "/admin/inquiries",
        label: "Inquiries",
        icon: Mail,
        badgeKey: "unreadInquiries",
      },
      { to: "/admin/subscribers", label: "Subscribers", icon: Users },
    ],
  },
  {
    groupName: "Website Pages & Content",
    items: [
      { to: "/admin/pages", label: "Pages & Visual Editor", icon: Layers },
      { to: "/admin/metrics", label: "Homepage Stats (5)", icon: BarChart3 },
      { to: "/admin/programs", label: "Impact & Commodities", icon: Activity },
      { to: "/admin/news", label: "News, Events & Notices", icon: Newspaper },
      { to: "/admin/procurement", label: "Vacancies & Tenders", icon: Scale },
      { to: "/admin/reports", label: "Reports & Audits", icon: FileText },
      { to: "/admin/policies", label: "Policies & Charters", icon: ShieldCheck },
      { to: "/admin/gallery", label: "Field Photos", icon: Camera },
      { to: "/admin/videos", label: "Videos", icon: Video },
    ],
  },
  {
    groupName: "Governance & History",
    items: [
      { to: "/admin/trustees", label: "Board & AMC Directory", icon: Landmark },
      { to: "/admin/milestones", label: "Our Story Timeline", icon: History },
      { to: "/admin/faqs", label: "FAQs", icon: HelpCircle },
    ],
  },
  {
    groupName: "Administration",
    items: [
      { to: "/admin/settings", label: "Site & Contact Settings", icon: Sliders },
      { to: "/admin/users", label: "Users & Roles", icon: UserCheck },
      { to: "/admin/audit-logs", label: "Audit Logs", icon: ShieldAlert },
    ],
  },
];

export function AdminSidebar({ onClose }: { onClose?: () => void }) {
  const location = useLocation();
  const { user, logout } = useAdminAuth();
  const visibleGroups = navGroups.map((group) => ({
    ...group,
    items: group.items.filter(
      (item) =>
        user?.role === "SUPER_ADMIN" || !["/admin/users", "/admin/audit-logs"].includes(item.to),
    ),
  }));
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    "Overview & Engagement": true,
    "Website Pages & Content": true,
    "Governance & History": true,
    Administration: true,
  });
  const [counts, setCounts] = useState<{
    pendingDonations: number;
    unreadInquiries: number;
    pendingMembershipsCount: number;
  }>({
    pendingDonations: 0,
    unreadInquiries: 0,
    pendingMembershipsCount: 0,
  });

  useEffect(() => {
    getDashboardAnalytics()
      .then((res: any) => {
        if (res) {
          setCounts({
            pendingDonations: res.pendingDonationsCount || 0,
            unreadInquiries: res.unreadInquiriesCount || 0,
            pendingMembershipsCount: res.pendingMembershipsCount || 0,
          });
        }
      })
      .catch(() => {});
  }, [location.pathname]);

  return (
    <aside className="w-72 bg-[#061410] text-slate-100 flex flex-col h-full shrink-0 border-r border-emerald-950/80 shadow-2xl">
      {/* Brand Header */}
      <div className="p-4 sm:p-5 border-b border-emerald-950/80 flex items-center gap-3 bg-[#040d0a]">
        <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-2xl bg-gradient-to-br from-amber-400/20 to-emerald-500/10 p-1 shadow-md border border-amber-400/60 grid place-items-center shrink-0">
          <img src={logo} alt="BHTF Emblem" className="h-full w-full object-contain" />
        </div>
        <div>
          <div className="text-xs sm:text-sm font-black tracking-wider text-white uppercase flex items-center gap-1.5">
            Bhutan Health Trust Fund
          </div>
          <div className="text-[10px] text-amber-400 font-bold tracking-wider uppercase flex items-center gap-1 mt-0.5">
            <Sparkles className="h-3 w-3 text-amber-400" />
            {user?.role === "SUPER_ADMIN" ? "Super Admin Portal" : "Editor Portal"}
          </div>
        </div>
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto scrollbar-thin scrollbar-thumb-emerald-950">
        {visibleGroups.map((group) => (
          <div key={group.groupName} className="space-y-1">
            {/* Group Header */}
            <button
              type="button"
              aria-expanded={expandedGroups[group.groupName]}
              onClick={() =>
                setExpandedGroups((current) => ({
                  ...current,
                  [group.groupName]: !current[group.groupName],
                }))
              }
              className="w-full text-left text-[10px] uppercase font-black tracking-widest text-amber-400/80 px-3 mb-1.5 flex items-center justify-between hover:text-amber-300"
            >
              <span>{group.groupName}</span>
              <span className="flex items-center gap-2">
                <span className="text-[9px] font-mono text-slate-500">{group.items.length}</span>
                <ChevronRight
                  className={`h-3 w-3 transition-transform ${expandedGroups[group.groupName] ? "rotate-90" : ""}`}
                />
              </span>
            </button>

            {/* Group Items */}
            {expandedGroups[group.groupName] && group.items.map((item) => {
              const isActive =
                location.pathname === item.to ||
                (item.to === "/admin/pages" && location.pathname.startsWith("/admin/page-editor"));
              const badgeCount = item.badgeKey ? (counts as any)[item.badgeKey] : 0;

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className={`group relative flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
                    isActive
                      ? "bg-gradient-to-r from-amber-500/20 via-emerald-500/15 to-transparent text-white border-l-4 border-amber-400 pl-2.5 shadow-md shadow-black/30 font-bold"
                      : "text-slate-300 hover:text-white hover:bg-white/[0.05] border-l-4 border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon
                      className={`h-4 w-4 shrink-0 transition ${
                        isActive ? "text-amber-400" : "text-amber-500/80 group-hover:text-amber-400"
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {badgeCount > 0 && (
                      <span
                        className={`text-[10px] font-black px-2 py-0.5 rounded-full font-mono ${
                          isActive
                            ? "bg-amber-400 text-slate-950 font-bold"
                            : "bg-amber-500/20 text-amber-300 border border-amber-400/30"
                        }`}
                      >
                        {badgeCount}
                      </span>
                    )}
                    <ChevronRight
                      className={`h-3.5 w-3.5 transition shrink-0 ${
                        isActive
                          ? "text-amber-400 opacity-100"
                          : "text-slate-600 opacity-0 group-hover:opacity-100"
                      }`}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User Profile Footer */}
      <div className="p-3.5 border-t border-emerald-950/80 bg-[#040d0a] space-y-2.5">
        {user && (
          <div className="p-2.5 bg-[#081813] rounded-xl border border-emerald-900/60 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-emerald-950 border border-amber-400/80 grid place-items-center text-amber-400 font-black text-xs shrink-0 shadow-xs">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-extrabold text-white text-xs truncate">{user.name}</div>
              <div className="text-[10px] text-amber-400/90 font-semibold tracking-wide flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                {user.role === "SUPER_ADMIN" ? "Super Administrator" : "Editor & CMS Manager"}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-slate-300 bg-white/5 hover:bg-white/10 hover:text-white transition border border-white/10"
          >
            <ExternalLink className="h-3 w-3 text-amber-400" />
            <span>Public Site ↗</span>
          </Link>

          <button
            type="button"
            onClick={logout}
            className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-rose-300 bg-rose-950/30 hover:bg-rose-900/50 hover:text-rose-200 transition cursor-pointer border border-rose-900/40"
          >
            <LogOut className="h-3 w-3" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
