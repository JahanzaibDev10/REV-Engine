import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { MagneticButton } from "./primitives";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jump = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const navTone = scrolled ? "text-brand-ink/80 hover:text-brand-navy" : "text-white/85 hover:text-white";
  const menuTone = scrolled ? "text-brand-navy" : "text-white";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl border-b border-black/5 shadow-[0_8px_30px_-18px_rgba(16,20,58,0.35)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between">
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); jump("#home"); }}
          className="group shrink-0 transition-transform duration-300 hover:scale-[1.02]"
          aria-label="RevEngine-IQ home"
        >
          <BrandLogo onDark={!scrolled} />
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={(e) => { e.preventDefault(); jump(n.href); }}
              className={`relative text-[13.5px] font-medium transition-colors duration-300 after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-brand-orange hover:after:w-full after:transition-all after:duration-300 ${navTone}`}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <MagneticButton href="#contact" variant="primary">Book Discovery Call</MagneticButton>
        </div>

        <button
          className={`lg:hidden grid h-10 w-10 place-items-center rounded-md transition-colors duration-300 hover:bg-white/10 ${menuTone}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-black/5 bg-white/95 backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="container-x flex flex-col gap-1 py-4">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={(e) => { e.preventDefault(); jump(n.href); }}
                className="rounded-md px-3 py-3 text-sm font-medium text-brand-ink hover:bg-brand-ivory transition-colors"
              >
                {n.label}
              </a>
            ))}
            <div className="mt-3 px-3">
              <MagneticButton href="#contact" variant="primary" className="w-full">Book Discovery Call</MagneticButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
