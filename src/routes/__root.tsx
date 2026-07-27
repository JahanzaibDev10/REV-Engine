import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import Lenis from "lenis";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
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
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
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
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "RevEngine-IQ — Revenue Intelligence & Pipeline Execution" },
      {
        name: "description",
        content:
          "RevEngine-IQ helps B2B companies recover revenue already sitting inside their CRM while building new outbound pipeline — CRM audits, pipeline reactivation, appointment setting, and revenue intelligence.",
      },
      {
        name: "keywords",
        content:
          "RevEngine-IQ, revenue recovery services, CRM revenue audit, pipeline reactivation, pipeline acceleration, B2B lead generation, appointment setting services, SDR-as-a-Service, sales process audit, revenue intelligence, forecast accuracy review, account expansion audit, dormant opportunity reactivation, CRM pipeline optimization, Kristie Morgan, Lillington NC",
      },
      { name: "author", content: "RevEngine-IQ" },
      { name: "robots", content: "index, follow" },
      { name: "theme-color", content: "#10143A" },
      { property: "og:title", content: "RevEngine-IQ — Revenue Intelligence & Pipeline Execution" },
      {
        property: "og:description",
        content:
          "Recover existing pipeline and build new outbound opportunity with revenue intelligence, CRM audits, and white-glove execution.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "RevEngine-IQ" },
      { property: "og:url", content: "https://revengine-iq.com/" },
      { property: "og:image", content: "https://revengine-iq.com/logo.png" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "RevEngine-IQ — Revenue Intelligence & Pipeline Execution" },
      {
        name: "twitter:description",
        content:
          "CRM recovery, pipeline acceleration, and B2B lead generation for modern revenue teams.",
      },
      { name: "twitter:image", content: "https://revengine-iq.com/logo.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "canonical", href: "https://revengine-iq.com/" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "apple-touch-icon", href: "/favicon.svg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              name: "RevEngine-IQ",
              url: "https://revengine-iq.com/",
              logo: "https://revengine-iq.com/logo.png",
              description:
                "B2B revenue intelligence and execution partner — CRM recovery, pipeline acceleration, lead generation, and appointment setting.",
              sameAs: ["https://www.linkedin.com/company/rev-engine-iq/"],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Lillington",
                addressRegion: "NC",
                postalCode: "27546",
                addressCountry: "US",
              },
              telephone: "+1-919-723-4591",
              email: "kristie.morgan07@gmail.com",
              founder: {
                "@type": "Person",
                name: "Kristie Morgan",
                jobTitle: "Founder & CEO",
                sameAs: ["https://www.linkedin.com/in/kristie-morgan/"],
              },
            },
            {
              "@type": "ProfessionalService",
              name: "RevEngine-IQ",
              url: "https://revengine-iq.com/",
              areaServed: "United States",
              serviceType: [
                "Revenue Recovery Services",
                "CRM Revenue Audit",
                "Pipeline Reactivation",
                "Pipeline Acceleration",
                "B2B Lead Generation",
                "Appointment Setting Services",
                "SDR-as-a-Service",
                "Sales Process Audit",
                "Revenue Intelligence",
              ],
              priceRange: "$$",
              openingHours: "Mo-Fr 09:00-17:00",
            },
            {
              "@type": "WebSite",
              name: "RevEngine-IQ",
              url: "https://revengine-iq.com/",
              description:
                "Recover existing revenue and build new outbound pipeline for B2B teams nationwide.",
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
