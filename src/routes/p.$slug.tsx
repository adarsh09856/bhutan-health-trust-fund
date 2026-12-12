import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { getPublicPage } from "@/lib/api/public.functions";
import type { PageBlockSection } from "@/lib/db/schema";
import { PageRenderer } from "@/components/page-renderer";
import { Loader2, ArrowLeft, Layers } from "lucide-react";

export const Route = createFileRoute("/p/$slug")({
  loader: async ({ params }) => {
    const page = await getPublicPage({ data: { slug: params.slug } }).catch(() => null);
    let parsedSections: PageBlockSection[] = [];
    if (page?.sections && Array.isArray(page.sections)) {
      parsedSections = page.sections as PageBlockSection[];
    } else if (page?.sectionsJson) {
      try {
        const parsed = JSON.parse(page.sectionsJson);
        if (Array.isArray(parsed)) parsedSections = parsed;
      } catch {}
    }
    return { initialPage: page, initialSections: parsedSections };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData?.initialPage?.title
          ? `${loaderData.initialPage.title} | Bhutan Health Trust Fund`
          : "Bhutan Health Trust Fund",
      },
      ...(loaderData?.initialPage?.metaDescription
        ? [{ name: "description", content: loaderData.initialPage.metaDescription }]
        : []),
    ],
  }),
  component: CustomPublicPageRoute,
});

export function CustomPublicPageRoute() {
  const { slug } = Route.useParams();
  const { initialPage, initialSections } = Route.useLoaderData();
  const [sections, setSections] = useState<PageBlockSection[]>(initialSections || []);
  const [title, setTitle] = useState(initialPage?.title || "");
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(!initialPage);

  useEffect(() => {
    setSections(initialSections || []);
    setTitle(initialPage?.title || "");
    setNotFound(!initialPage);
    async function load() {
      try {
        const page = await getPublicPage({ data: { slug } });
        if (!page) {
          setNotFound(true);
        } else {
          setTitle(page.title);
          setNotFound(false);
          try {
            const parsed = Array.isArray((page as any).sections)
              ? (page as any).sections
              : JSON.parse(page.sectionsJson);
            setSections(parsed);
          } catch {
            setSections([]);
          }
        }
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-slate-500 gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
        <span className="text-xs">Loading page content...</span>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 space-y-4">
        <div className="h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
          <Layers className="h-8 w-8" />
        </div>
        <h1 className="text-2xl font-serif font-bold text-slate-900">Page Not Found</h1>
        <p className="text-sm text-slate-600 max-w-md font-sans">
          The custom page you are looking for does not exist or has not been published live yet.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-5 py-2.5 rounded-lg text-xs uppercase tracking-wider transition-all"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>
      </div>
    );
  }

  const hasHeroFirst = sections.length > 0 && sections[0]?.type === "hero";

  return (
    <div className={`min-h-screen bg-[#FAF8F3] ${hasHeroFirst ? "pt-16 sm:pt-20" : "pt-24 sm:pt-28"}`}>
      <PageRenderer sections={sections} interactive={false} />
    </div>
  );
}
