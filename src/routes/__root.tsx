import { ConfirmationProvider } from "@/components/confirmation-provider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { AdminAuthProvider } from "@/lib/admin-auth";
import { LanguageProvider } from "@/lib/i18n/language-context";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { AdminTopBar } from "@/components/admin/admin-topbar";
import { PublicPageSections } from "@/components/public/public-page-sections";
import { FloatingDonateCta } from "@/components/floating-donate-cta";

function NotFoundComponent() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "Bhutan Health Trust Fund — Healthy People, Stronger Bhutan" },
      {
        name: "description",
        content:
          "Bhutan Health Trust Fund finances essential medicines and vaccines to strengthen primary healthcare for every Bhutanese.",
      },
      { name: "author", content: "Bhutan Health Trust Fund" },
      {
        property: "og:title",
        content: "Bhutan Health Trust Fund — Healthy People, Stronger Bhutan",
      },
      {
        property: "og:description",
        content:
          "Bhutan Health Trust Fund finances essential medicines and vaccines to strengthen primary healthcare for every Bhutanese.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@bhtf" },
      {
        name: "twitter:title",
        content: "Bhutan Health Trust Fund — Healthy People, Stronger Bhutan",
      },
      {
        name: "twitter:description",
        content:
          "Bhutan Health Trust Fund finances essential medicines and vaccines to strengthen primary healthcare for every Bhutanese.",
      },
      { property: "og:image", content: "/assets/hero-bhutan.jpg" },
      { name: "twitter:image", content: "/assets/hero-bhutan.jpg" },
    ],
    links: [
      {
        rel: "icon",
        type: "image/png",
        href: "/logo.png",
      },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Tibetan:wght@400;500;600;700;800;900&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <QueryClientProvider client={queryClient}>
      <AdminAuthProvider>
        <LanguageProvider>
          <ConfirmationProvider>
            <div className="flex min-h-dvh flex-col bg-background text-foreground">
              <AdminTopBar />
              {!isAdminRoute && <SiteHeader />}
              <main className={!isAdminRoute ? "flex-1 bg-bhutan-lattice" : "flex-1"}>
                <Outlet />
                {!isAdminRoute && <PublicPageSections />}
              </main>
              {!isAdminRoute && <FloatingDonateCta />}
              {!isAdminRoute && <SiteFooter />}
            </div>
            <Toaster position="top-right" richColors />
          </ConfirmationProvider>
        </LanguageProvider>
      </AdminAuthProvider>
    </QueryClientProvider>
  );
}
