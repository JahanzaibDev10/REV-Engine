import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { SERVICE_NAV } from "@/data/revenue-services";
import { BrandLogo } from "./BrandLogo";
import { MagneticButton } from "./primitives";

const NAV = [
  { label: "Home", to: "/" as const },
  { label: "About", to: "/about" as const },
  { label: "Industries", to: "/industries" as const },
  { label: "Contact", to: "/contact" as const },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const onServices = pathname === "/solutions";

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
          <Link
            to="/"
            className={`relative text-[13px] xl:text-[13.5px] font-medium transition-colors duration-300 after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-brand-orange hover:after:w-full after:transition-all after:duration-300 ${
              pathname === "/" ? "text-brand-orange after:w-full" : navTone
            }`}
          >
            Home
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className={`inline-flex items-center gap-1 text-[13px] xl:text-[13.5px] font-medium transition-colors ${
                onServices ? "text-brand-orange" : navTone
              }`}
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
                  <Link
                    to="/solutions"
                    className="block rounded-xl px-3 py-2.5 text-[13px] font-semibold text-brand-navy hover:bg-brand-ivory"
                  >
                    All Services
                  </Link>
                  <div className="my-1 h-px bg-brand-navy/10" />
                  {SERVICE_NAV.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="block rounded-xl px-3 py-2 text-[12.5px] text-brand-ink/75 hover:bg-brand-ivory hover:text-brand-navy"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/how-it-works"
            className={`relative text-[13px] xl:text-[13.5px] font-medium transition-colors duration-300 after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-brand-orange hover:after:w-full after:transition-all after:duration-300 ${
              pathname === "/how-it-works" ? "text-brand-orange after:w-full" : navTone
            }`}
          >
            How It Works
          </Link>

          {NAV.filter((n) => n.to !== "/").map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className={`relative text-[13px] xl:text-[13.5px] font-medium transition-colors duration-300 after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-brand-orange hover:after:w-full after:transition-all after:duration-300 ${
                pathname === n.to ? "text-brand-orange after:w-full" : navTone
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block shrink-0">
          <MagneticButton href="/contact" variant="primary" className="!px-5 !py-3 text-[13px] xl:!px-7">
            <span className="xl:hidden">Get Assessment</span>
            <span className="hidden xl:inline">Request a Revenue Assessment</span>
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
            <Link
              to="/"
              className={`rounded-md px-3 py-3 text-sm font-medium transition-colors ${
                pathname === "/"
                  ? "bg-brand-orange/10 text-brand-orange"
                  : "text-brand-ink hover:bg-brand-ivory"
              }`}
            >
              Home
            </Link>

            <button
              type="button"
              className={`flex items-center justify-between rounded-md px-3 py-3 text-left text-sm font-medium ${
                onServices
                  ? "bg-brand-orange/10 text-brand-orange"
                  : "text-brand-ink hover:bg-brand-ivory"
              }`}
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
                <Link
                  to="/solutions"
                  className="block rounded-md px-3 py-2 text-sm font-medium text-brand-navy hover:bg-brand-ivory"
                >
                  All Services
                </Link>
                {SERVICE_NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="block rounded-md px-3 py-2 text-[13px] text-brand-ink/75 hover:bg-brand-ivory"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}

            <Link
              to="/how-it-works"
              className={`rounded-md px-3 py-3 text-sm font-medium transition-colors ${
                pathname === "/how-it-works"
                  ? "bg-brand-orange/10 text-brand-orange"
                  : "text-brand-ink hover:bg-brand-ivory"
              }`}
            >
              How It Works
            </Link>

            {NAV.filter((n) => n.to !== "/").map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className={`rounded-md px-3 py-3 text-sm font-medium transition-colors ${
                  pathname === n.to
                    ? "bg-brand-orange/10 text-brand-orange"
                    : "text-brand-ink hover:bg-brand-ivory"
                }`}
              >
                {n.label}
              </Link>
            ))}

            <div className="mt-3 px-3">
              <MagneticButton href="/contact" variant="primary" className="w-full">
                Request a Revenue Assessment
              </MagneticButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
