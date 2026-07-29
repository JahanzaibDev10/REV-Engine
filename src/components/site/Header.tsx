import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { MAJOR_SERVICE_NAV } from "@/data/major-services";
import { BrandLogo } from "./BrandLogo";
import { MagneticButton } from "./primitives";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Industries", href: "#industries" },
  { label: "Contact", href: "#contact" },
];

function scrollToSection(href: string) {
  const id = href.replace(/^#/, "");
  if (!id) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const onHome = window.location.pathname === "/";
  if (onHome) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  } else {
    window.location.href = `/${href}`;
  }
}

function NavAnchor({
  href,
  children,
  className,
  onNavigate,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  onNavigate?: () => void;
}) {
  return (
    <a
      href={`/${href}`}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        scrollToSection(href);
        onNavigate?.();
      }}
    >
      {children}
    </a>
  );
}

function ServicePathLink({
  to,
  children,
  className,
  onNavigate,
}: {
  to: string;
  children: React.ReactNode;
  className?: string;
  onNavigate?: () => void;
}) {
  return (
    <a
      href={to}
      className={className}
      onClick={() => {
        onNavigate?.();
      }}
    >
      {children}
    </a>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  const showSolid = scrolled || !isHome;
  const navTone = showSolid
    ? "text-brand-ink/80 hover:text-brand-navy"
    : "text-white/85 hover:text-white";
  const menuTone = showSolid ? "text-brand-navy" : "text-white";

  const linkClass = (active = false) =>
    `relative text-[13px] xl:text-[13.5px] font-medium transition-colors duration-300 after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-brand-orange hover:after:w-full after:transition-all after:duration-300 ${
      active ? "text-brand-orange after:w-full" : navTone
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        showSolid
          ? "bg-white/90 backdrop-blur-xl border-b border-black/5 shadow-[0_8px_30px_-18px_rgba(16,20,58,0.35)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-[72px] sm:h-[80px] items-center justify-between gap-3 sm:gap-4">
        <Link
          to="/"
          className="group shrink-0 transition-transform duration-300 hover:scale-[1.02]"
          aria-label="RevEngine-IQ home"
        >
          <BrandLogo onDark={!showSolid} variant={open ? "compact" : "default"} />
        </Link>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-7" aria-label="Main navigation">
          <NavAnchor href="#" className={linkClass()}>
            Home
          </NavAnchor>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className={`inline-flex items-center gap-1 text-[13px] xl:text-[13.5px] font-medium transition-colors ${navTone}`}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((v) => !v)}
            >
              Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {servicesOpen && (
              <div className="absolute left-0 top-full z-50 pt-3">
                <div className="min-w-[17rem] rounded-2xl border border-brand-navy/10 bg-white p-2 shadow-[0_24px_60px_-28px_rgba(16,20,58,0.45)]">
                  <ServicePathLink
                    to="/services"
                    className="block rounded-xl px-3 py-2.5 text-[13px] font-semibold text-brand-navy hover:bg-brand-ivory"
                  >
                    All Services
                  </ServicePathLink>
                  <div className="my-1 h-px bg-brand-navy/10" />
                  {MAJOR_SERVICE_NAV.map((item) => (
                    <ServicePathLink
                      key={item.href}
                      to={item.href}
                      className="block rounded-xl px-3 py-2 text-[12.5px] text-brand-ink/75 hover:bg-brand-ivory hover:text-brand-navy"
                    >
                      {item.label}
                    </ServicePathLink>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavAnchor href="#how-it-works" className={linkClass()}>
            How It Works
          </NavAnchor>

          {NAV.map((n) => (
            <NavAnchor key={n.href} href={n.href} className={linkClass()}>
              {n.label}
            </NavAnchor>
          ))}
        </nav>

        <div className="hidden lg:block shrink-0">
          <MagneticButton href="/#contact" variant="primary" className="!px-5 !py-3 text-[13px] xl:!px-7">
            <span className="xl:hidden">Book Assessment</span>
            <span className="hidden xl:inline">Book an Assessment</span>
          </MagneticButton>
        </div>

        <button
          type="button"
          className={`lg:hidden grid h-10 w-10 place-items-center rounded-md transition-colors duration-300 hover:bg-white/10 ${menuTone}`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-black/5 bg-white/95 backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="container-x flex max-h-[min(70vh,32rem)] flex-col gap-1 overflow-y-auto py-4">
            <NavAnchor
              href="#"
              className="rounded-md px-3 py-3 text-sm font-medium text-brand-ink hover:bg-brand-ivory"
              onNavigate={() => setOpen(false)}
            >
              Home
            </NavAnchor>

            <button
              type="button"
              className="flex items-center justify-between rounded-md px-3 py-3 text-left text-sm font-medium text-brand-ink hover:bg-brand-ivory"
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((v) => !v)}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {mobileServicesOpen && (
              <div className="mb-1 ml-2 space-y-1 border-l border-brand-navy/10 pl-3">
                <ServicePathLink
                  to="/services"
                  className="block rounded-md px-3 py-2 text-sm font-medium text-brand-navy hover:bg-brand-ivory"
                  onNavigate={() => setOpen(false)}
                >
                  All Services
                </ServicePathLink>
                {MAJOR_SERVICE_NAV.map((item) => (
                  <ServicePathLink
                    key={item.href}
                    to={item.href}
                    className="block rounded-md px-3 py-2 text-[13px] text-brand-ink/75 hover:bg-brand-ivory"
                    onNavigate={() => setOpen(false)}
                  >
                    {item.label}
                  </ServicePathLink>
                ))}
              </div>
            )}

            <NavAnchor
              href="#how-it-works"
              className="rounded-md px-3 py-3 text-sm font-medium text-brand-ink hover:bg-brand-ivory"
              onNavigate={() => setOpen(false)}
            >
              How It Works
            </NavAnchor>

            {NAV.map((n) => (
              <NavAnchor
                key={n.href}
                href={n.href}
                className="rounded-md px-3 py-3 text-sm font-medium text-brand-ink hover:bg-brand-ivory"
                onNavigate={() => setOpen(false)}
              >
                {n.label}
              </NavAnchor>
            ))}

            <div className="mt-3 px-3">
              <MagneticButton href="/#contact" variant="primary" className="w-full">
                Book an Assessment
              </MagneticButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
