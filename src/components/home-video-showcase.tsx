import { useEffect, useRef, useState } from "react";
import { Pause, Play, Film, X, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useLanguage } from "@/lib/i18n/language-context";

export function HomeVideoShowcase({ variant = "home" }: { variant?: "home" | "story" }) {
  const { isDzongkha } = useLanguage();
  const isStory = variant === "story";
  const videoSrc = isStory ? "/assets/bhtf-story-bg.mp4" : "/assets/bhtf-ambient-bg.mp4";
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [filmOpen, setFilmOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = (reduced: boolean) => {
      setPrefersReducedMotion(reduced);
      const el = videoRef.current;
      if (!el) return;
      if (reduced) {
        el.removeAttribute("autoplay");
        el.pause();
        setIsPlaying(false);
      }
    };

    syncMotion(mq.matches);
    const onMotionChange = (e: MediaQueryListEvent) => syncMotion(e.matches);
    mq.addEventListener("change", onMotionChange);

    // Deferred loading fallback for browsers without native video loading="lazy"
    const videoEl = videoRef.current;
    const supportsNativeLazy =
      typeof HTMLMediaElement !== "undefined" &&
      Object.hasOwn(HTMLMediaElement.prototype, "loading");

    let observer: IntersectionObserver | null = null;
    if (videoEl && !supportsNativeLazy) {
      const deferredPoster = videoEl.dataset.poster;
      const deferredSrc = videoEl.dataset.src;
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            if (deferredPoster) {
              videoEl.poster = deferredPoster;
              delete videoEl.dataset.poster;
            }
            if (deferredSrc && !videoEl.src) {
              videoEl.src = deferredSrc;
              delete videoEl.dataset.src;
              videoEl.preload = "metadata";
              videoEl.load();
              if (!mq.matches) {
                videoEl.play().catch(() => {});
              }
            }
            observer?.unobserve(videoEl);
          }
        },
        { rootMargin: "200px 0px" },
      );
      observer.observe(videoEl);
    } else if (videoEl) {
      // Native lazy browser: populate src/poster immediately with loading="lazy"
      if (videoEl.dataset.poster) {
        videoEl.poster = videoEl.dataset.poster;
        delete videoEl.dataset.poster;
      }
      if (videoEl.dataset.src && !videoEl.src) {
        videoEl.src = videoEl.dataset.src;
        delete videoEl.dataset.src;
      }
    }

    return () => {
      mq.removeEventListener("change", onMotionChange);
      observer?.disconnect();
    };
  }, []);

  const handleTogglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const openFilmDialog = () => {
    setFilmOpen(true);
    dialogRef.current?.showModal();
  };

  const closeFilmDialog = () => {
    setFilmOpen(false);
    dialogRef.current?.close();
  };

  return (
    <section className="container-page mt-12 sm:mt-16">
      <div className="relative rounded-3xl overflow-hidden shadow-elevated border border-emerald-900/20 bg-[#062822] isolate">
        <div className="bhutan-weave-border w-full relative z-20" aria-hidden="true" />

        {/* Ambient Background Video Layer */}
        <video
          ref={videoRef}
          // @ts-expect-error loading="lazy" on <video> is standardized in modern browsers with IO fallback above
          loading="lazy"
          autoPlay={!prefersReducedMotion}
          loop
          muted
          playsInline
          preload="none"
          width={1280}
          height={720}
          data-src={videoSrc}
          data-poster="/assets/hero-bhutan.jpg"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover scale-105 opacity-75 pointer-events-none"
        />

        {/* Subtle Architectural Pattern + Gradient Scrim */}
        <div className="absolute inset-0 video-scrim-overlay pointer-events-none" />
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(rgba(212, 162, 55, 0.35) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10 p-6 sm:p-10 lg:p-14 grid lg:grid-cols-[1.3fr_0.9fr] gap-8 items-center text-white">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-amber-300/35 text-amber-200 text-xs font-semibold tracking-wide">
              <Film className="size-3.5" aria-hidden="true" />
              <span>
                {isStory
                  ? isDzongkha
                    ? "བྱུང་རབས་དང་འགན་ཁུར་གློག་བརྙན།"
                    : "Royal Charter Heritage Film"
                  : isDzongkha
                    ? "འབྲུག་གསོ་བའི་བློ་གཏད་མ་དངུལ་གྱི་བྱ་བ།"
                    : "Bhutan Health Trust Fund in Action"}
              </span>
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-white">
              {isStory
                ? isDzongkha
                  ? "སྤྱི་ལོ་ ༡༩༩༨ ལས་ ད་ལྟོ་ཚུན་ རྒྱལ་ཡོངས་འཕྲོད་བསྟེན་གྱི་ལོ་རྒྱུས།"
                  : "From a Royal Vision in 1998 to Lifelong Healthcare Security"
                : isDzongkha
                  ? "རྒྱལ་ཡོངས་སྨན་རྫས་དང་སྨན་ཁབ་ཀྱི་ཉེན་སྲུང་དངོས་མཐོང་།"
                  : "Sustaining Unbroken Access to Essential Medicines & Vaccines"}
            </h2>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl">
              {isStory
                ? isDzongkha
                  ? "མི་དབང་འབྲུག་རྒྱལ་བཞི་པ་མཆོག་གི་དགོངས་གཏད་དང་ བཅའ་ཡིག་ཆེན་མོ་ལས་བརྟེན་ འབྲུག་རྒྱལ་ཁབ་ཀྱི་མི་སེར་ཚུ་ལུ་ རིན་མེད་གསོ་བའི་མ་དངུལ་སྲ་བརྟན་བཟོ་ཡོད།"
                  : "Guided by HM the Fourth Druk Gyalpo’s 2000 Royal Charter, BHTF grew from initial sovereign pledges into Bhutan’s permanent endowment safeguarding essential medicines and vaccines."
                : isDzongkha
                  ? "འབྲུག་རྒྱལ་ཁབ་ཀྱི་རྫོང་ཁག་ ༢༠ ཆ་མཉམ་ནང་ སྨན་ཁང་དང་བདེ་འཕྲོད་ལྟེ་བ་ཚུ་ལུ་ རིན་མེད་ཀྱི་སྨན་རྫས་དང་སྨན་ཁབ་དུས་ཐོག་བཀྲམ་སྤེལ་འབད་དོ་ཡོད།"
                  : "From national medical stores in Thimphu to remote gewog health units across all 20 Dzongkhags, endowment yields finance life-saving supplies without burdening any citizen."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={openFilmDialog}
                className="inline-flex items-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm px-5 py-2.5 shadow-lg transition cursor-pointer"
              >
                <Play className="size-4 fill-slate-950" aria-hidden="true" />
                <span>
                  {isDzongkha ? "གློག་བརྙན་གཟིགས།" : "Watch Official BHTF Film"}
                </span>
              </button>

              <Link
                to="/our-impact"
                className="inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-xs sm:text-sm px-5 py-2.5 transition"
              >
                <span>{isDzongkha ? "ཕན་འབྲས་ལྟ།" : "Explore National Impact"}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={handleTogglePlayback}
                aria-pressed={!isPlaying}
                aria-label={isPlaying ? "Pause background video" : "Play background video"}
                className="inline-flex items-center gap-1.5 rounded-full bg-black/35 hover:bg-black/55 border border-white/20 text-white/90 text-xs font-medium px-3.5 py-2 transition cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="size-3.5" aria-hidden="true" />
                    <span>Pause Bg</span>
                  </>
                ) : (
                  <>
                    <Play className="size-3.5" aria-hidden="true" />
                    <span>Play Bg</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {[
              {
                stat: "1998",
                label: isDzongkha ? "འགོ་བཙུགས་ལོ།" : "Royal Mandate Year",
                sub: "Launched at WHO Geneva",
              },
              {
                stat: "20 / 20",
                label: isDzongkha ? "རྫོང་ཁག་ཁྱབ་ཚད།" : "Dzongkhag Supply Network",
                sub: "All gewogs & district hospitals",
              },
              {
                stat: "438 + 110",
                label: isDzongkha ? "སྨན་རྫས་ཁག་ཚད།" : "Protected Formulations",
                sub: "Modern & so-wai rigpa",
              },
              {
                stat: "100%",
                label: isDzongkha ? "རིན་མེད་ཐོབ་སྐལ།" : "Universal Free Access",
                sub: "Zero point-of-care fees",
              },
            ].map((item) => (
              <div
                key={item.stat}
                className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 text-left"
              >
                <div className="text-xl sm:text-2xl font-black text-amber-300 leading-tight">
                  {item.stat}
                </div>
                <div className="text-xs font-bold text-white mt-1 leading-snug">
                  {item.label}
                </div>
                <div className="text-[11px] text-white/70 mt-0.5 leading-tight">
                  {item.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Native Accessible Video Modal for Official BHTF Documentary */}
      <dialog
        ref={dialogRef}
        onClose={() => setFilmOpen(false)}
        aria-label="Official Bhutan Health Trust Fund Film"
        className="backdrop:bg-slate-950/80 bg-slate-950 text-white rounded-2xl p-0 max-w-4xl w-[94vw] m-auto shadow-2xl border border-white/15 overflow-hidden"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-slate-900">
          <div className="text-sm font-bold text-white">
            Safeguarding Every Child — Bhutan Health Trust Fund
          </div>
          <button
            type="button"
            onClick={closeFilmDialog}
            aria-label="Close video dialog"
            className="size-8 rounded-full bg-white/10 hover:bg-white/20 grid place-items-center text-white cursor-pointer"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        <div className="aspect-video w-full bg-black">
          {filmOpen && (
            <iframe
              className="w-full h-full"
              src="https://www.youtube-nocookie.com/embed/Z-_rY8TjJZo?autoplay=1&rel=0"
              title="Safeguarding Every Child against Hepatitis B - Bhutan Health Trust Fund"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      </dialog>
    </section>
  );
}
