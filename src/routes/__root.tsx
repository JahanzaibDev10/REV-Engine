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
      { title: "RevEngine-IQ — Driving Revenue Intelligence | B2B Lead Generation" },
      {
        name: "description",
        content:
          "RevEngine-IQ is a B2B revenue growth consultancy specializing in intelligent lead generation, appointment setting, and revenue intelligence. Founded by Kristie Morgan in Lillington, NC — serving clients nationwide.",
      },
      {
        name: "keywords",
        content:
          "RevEngine-IQ, B2B lead generation, appointment setting, revenue intelligence, sales pipeline, revenue growth, Kristie Morgan, Lillington NC",
      },
      { name: "author", content: "RevEngine-IQ" },
      { name: "robots", content: "index, follow" },
      { name: "theme-color", content: "#10143A" },
      { property: "og:title", content: "RevEngine-IQ — Driving Revenue Intelligence" },
      {
        property: "og:description",
        content:
          "Accelerate your sales pipeline with intelligent lead generation, appointment setting, and revenue intelligence for B2B companies nationwide.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "RevEngine-IQ" },
      { property: "og:url", content: "https://revengine-iq.com/" },
      { property: "og:image", content: "https://revengine-iq.com/logo.png" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "RevEngine-IQ — Driving Revenue Intelligence" },
      {
        name: "twitter:description",
        content:
          "B2B lead generation, appointment setting, and revenue intelligence for modern revenue teams.",
      },
      { name: "twitter:image", content: "https://revengine-iq.com/logo.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "canonical", href: "https://revengine-iq.com/" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "icon", href: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/logo.png" },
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
                "B2B revenue growth consultancy — lead generation, appointment setting, and revenue intelligence.",
              sameAs: ["https://www.linkedin.com/company/rev-engine-iq/"],
              address: {
                "@type": "PostalAddress",
                addressLocality: "Lillington",
                addressRegion: "NC",
                postalCode: "27546",
                addressCountry: "US",
              },
              telephone: "+1-984-234-5400",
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
                "Lead Generation",
                "Appointment Setting",
                "Revenue Intelligence",
                "Sales Optimization",
              ],
              priceRange: "$$",
              openingHours: "Mo-Fr 09:00-17:00",
            },
            {
              "@type": "WebSite",
              name: "RevEngine-IQ",
              url: "https://revengine-iq.com/",
              description: "Driving Revenue Intelligence for B2B teams nationwide.",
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
