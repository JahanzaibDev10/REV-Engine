import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { MagneticButton } from "./primitives";

const NAV = [
  { label: "Home", to: "/" as const },
  { label: "About Us", to: "/about" as const },
  { label: "Our Team", to: "/team" as const },
  { label: "Solutions", to: "/solutions" as const },
  { label: "Industries", to: "/industries" as const },
  { label: "Contact", to: "/contact" as const },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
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
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <Link
          to="/"
          className="group shrink-0 transition-transform duration-300 hover:scale-[1.02]"
          aria-label="RevEngine-IQ home"
        >
          <BrandLogo onDark={!showSolid} variant={open ? "compact" : "default"} />
        </Link>

        <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Main navigation">
          {NAV.map((n) => (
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
          <MagneticButton href="/contact" variant="primary">
            Book Discovery Call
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
          <div className="container-x flex flex-col gap-1 py-4">
            {NAV.map((n) => (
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
                Book Discovery Call
              </MagneticButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
