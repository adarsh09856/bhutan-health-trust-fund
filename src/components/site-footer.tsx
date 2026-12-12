import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Facebook,
  Heart,
  Loader2,
  Mail,
  Phone,
  MapPin,
  Send,
  Youtube,
} from "lucide-react";
import logo from "@/assets/logo.png";
import { useLanguage } from "@/lib/i18n/language-context";
import { getPublicSettings, subscribeNewsletter } from "@/lib/api/public.functions";
import { toast } from "sonner";

export function SiteFooter() {
  const { t, isDzongkha } = useLanguage();
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [subEmail, setSubEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getPublicSettings()
      .then((res) => {
        if (res && typeof res === "object") setSettings(res);
      })
      .catch(() => {});
  }, []);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subEmail.trim()) return;
    setSubmitting(true);
    try {
      const res = await subscribeNewsletter({ data: { email: subEmail.trim() } });
      toast.success(res.message || "Subscribed to BHTF updates.");
      setSubEmail("");
    } catch (err: any) {
      toast.error(err?.message || "Please enter a valid email address.");
    } finally {
      setSubmitting(false);
    }
  };

  const phone = settings["secretariat_phone"] || "02-338636 / 338637 / 77348083";
  const email = settings["secretariat_email"] || "bhtf@bhtf.bt";
  const address =
    settings["secretariat_address"] || t("topbar_address", "Lower Motithang, Thori Lam, Thimphu, Bhutan");
  const facebookUrl =
    settings["social_facebook"] || "https://www.facebook.com/profile.php?id=100006126615023";
  const youtubeUrl = settings["social_youtube"] || "";

  return (
    <footer className="bg-gradient-footer text-white mt-20 relative overflow-hidden">
      {/* Main Footer Grid */}
      <div className="container-page py-14 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_0.9fr_1fr_1.2fr] gap-8 sm:gap-10">
        {/* Col 1: Brand & Royal Mandate */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="size-14 rounded-full bg-white p-1 shadow-card shrink-0 grid place-items-center">
              <img src={logo} alt="BHTF Emblem" className="size-full object-contain" />
            </div>
            <div>
              <span className="font-dzongkha text-xs text-amber-300 font-bold tracking-normal block leading-tight">
                ༄༅༎ འབྲུག་གསོ་བའི་བློ་གཏད་མ་དངུལ ༎
              </span>
              <h3 className="text-base font-bold text-white tracking-tight mt-0.5">
                Bhutan Health Trust Fund
              </h3>
            </div>
          </div>

          <p className="text-xs text-white/75 leading-relaxed font-sans">
            {t(
              "footer_charter_note",
              "Established under Royal Charter in 2000 to guarantee uninterrupted financing for essential medicines and vaccines across all 20 Dzongkhags in Bhutan."
            )}
          </p>

          {/* Public Newsletter Subscription Form -> synced to /admin/subscribers */}
          <form onSubmit={handleSubscribe} className="pt-2 space-y-2 max-w-xs">
            <label htmlFor="footer-newsletter-email" className="block text-[11px] font-bold uppercase tracking-wider text-amber-300">
              {isDzongkha ? "གསར་འཕྲིན་མངགས་ཉོ།" : "Subscribe to BHTF Bulletins"}
            </label>
            <div className="flex gap-1.5">
              <input
                id="footer-newsletter-email"
                type="email"
                required
                value={subEmail}
                onChange={(e) => setSubEmail(e.target.value)}
                placeholder="email@example.bt"
                className="flex-1 min-w-0 rounded-full bg-white/10 border border-white/20 px-3.5 py-2 text-xs text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-amber-300"
              />
              <button
                type="submit"
                disabled={submitting}
                aria-label="Subscribe to newsletter"
                className="inline-flex items-center justify-center rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs px-3.5 py-2 transition cursor-pointer disabled:opacity-60 shrink-0"
              >
                {submitting ? <Loader2 className="size-3.5 animate-spin" /> : <Send className="size-3.5" />}
              </button>
            </div>
          </form>
        </div>

        {/* Col 2: About BHTF */}
        <div>
          <h4 className="font-bold text-sm mb-4 text-white">{t("footer_col_about", "About BHTF")}</h4>
          <ul className="space-y-2.5 text-xs text-white/75">
            <li>
              <Link to="/about" className="hover:text-emerald-300 transition-colors">
                {t("nav_about_us", "About Us")}
              </Link>
            </li>
            <li>
              <Link to="/about/organization" className="hover:text-emerald-300 transition-colors">
                {t("nav_organization", "Organogram")}
              </Link>
            </li>
            <li>
              <Link to="/about/trustees" className="hover:text-emerald-300 transition-colors">
                {t("nav_trustees", "Board of Directors")}
              </Link>
            </li>
            <li>
              <Link to="/about/committees" className="hover:text-emerald-300 transition-colors">
                {t("nav_amc", "Asset Management Committee")}
              </Link>
            </li>
            <li>
              <Link to="/about/secretariat" className="hover:text-emerald-300 transition-colors">
                {t("nav_secretariat", "Secretariat")}
              </Link>
            </li>
            <li>
              <Link to="/our-story" className="hover:text-emerald-300 transition-colors">
                {t("nav_our_story", "Our Story")}
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Resources & Impact */}
        <div>
          <h4 className="font-bold text-sm mb-4 text-white">{t("footer_col_formularies", "Impact & Formularies")}</h4>
          <ul className="space-y-2.5 text-xs text-white/75">
            <li>
              <Link to="/our-work" className="hover:text-emerald-300 transition-colors">
                {isDzongkha ? "ཉེ་བར་མཁོ་བའི་སྨན་རྫས་ ༤༣༨" : "438 Essential Medicines"}
              </Link>
            </li>
            <li>
              <Link to="/our-work" className="hover:text-emerald-300 transition-colors">
                {isDzongkha ? "གསོ་བ་རིག་པའི་སྨན་སྦྱོར་ ༡༡༠" : "110 Traditional Medicines"}
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Get Involved */}
        <div>
          <h4 className="font-bold text-sm mb-4 text-white">{t("footer_col_contribute", "Contribute")}</h4>
          <ul className="space-y-2.5 text-xs text-white/75">
            <li>
              <Link
                to="/donate"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FBBF24] via-[#F59E0B] to-[#D97706] hover:from-[#FDE68A] hover:to-[#F59E0B] text-[#062822] font-black text-xs px-4 py-2 shadow-lg shadow-amber-500/20 ring-1 ring-amber-300 transition active:scale-95 whitespace-nowrap"
              >
                <Heart className="size-3.5 fill-[#062822] text-[#062822] shrink-0" aria-hidden="true" />
                <span>{isDzongkha ? "ཞལ་འདེབས་ཕུལ།" : "Donate Now"}</span>
              </Link>
              <span className="mt-1.5 block text-[11px] font-medium text-amber-200/85">
                {isDzongkha ? "གཞུང་གི་ ༡:༡ མཉམ་སྦྱོར།" : "1:1 RGoB Sovereign Match"}
              </span>
            </li>
            <li>
              <Link to="/donate" className="hover:text-emerald-300 transition-colors">
                {isDzongkha ? "དཔྱ་ཁྲལ་གུ་ཡངས། (E-73)" : "DRC Tax Relief (E-73)"}
              </Link>
            </li>
            <li>
              <Link to="/news" className="hover:text-emerald-300 transition-colors">
                {isDzongkha ? "སྤྱི་ཟླ་ ༡༡ པའི་ཚེས་ ༡༡ མ་དངུལ་ཉིན་མ།" : "11 Nov BHTF Day"}
              </Link>
            </li>
            <li>
              <Link to="/news" className="hover:text-emerald-300 transition-colors">
                {isDzongkha ? "སྤྱི་ཟླ་ ༡༢ པའི་ཚེས་ ༡༧ མ་དངུལ་བསྡུ་སྒྲིལ།" : "17 Dec RSEB Crowd Fundraising"}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-emerald-300 transition-colors">
                {isDzongkha ? "ཐབས་བྱུས་མཉམ་འབྲེལ།" : "Strategic Partnerships"}
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 5: Contact */}
        <div className="space-y-4">
          <h4 className="font-bold text-sm text-white">
            {t("nav_contact", "Contact Us")}
          </h4>
          <ul className="space-y-2.5 text-xs text-white/80">
            <li className="flex items-start gap-2">
              <MapPin className="size-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-emerald-400 shrink-0" />
              <span>{phone}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-emerald-400 shrink-0" />
              <span>{email}</span>
            </li>
            <li className="flex items-center gap-2 text-xs text-white/70">
              <span className="font-mono text-emerald-300 font-bold">WhatsApp:</span>
              <span>77348083</span>
            </li>
          </ul>

          <div className="pt-1 flex gap-2">
            {facebookUrl && (
              <a
                href={facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="grid place-items-center size-8 rounded-full bg-white/10 hover:bg-emerald-600 hover:text-white transition text-white/80"
                aria-label="Official BHTF Facebook Profile"
              >
                <Facebook className="size-3.5" />
              </a>
            )}
            {youtubeUrl && (
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="grid place-items-center size-8 rounded-full bg-white/10 hover:bg-rose-600 hover:text-white transition text-white/80"
                aria-label="Official BHTF YouTube Channel"
              >
                <Youtube className="size-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>

    </footer>
  );
}
