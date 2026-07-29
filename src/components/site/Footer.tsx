import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Linkedin } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE } from "@/data/site-content";

const NAV = [
  { label: "Home", href: "#" },
  { label: "About Us", href: "#about" },
  { label: "Our Team", href: "#team" },
  { label: "Services", href: "/services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Industries", href: "#industries" },
  { label: "Contact", href: "#contact" },
];

const LEGAL = [
  { label: "Privacy Policy", to: "/privacy" as const },
  { label: "Terms and Conditions", to: "/terms" as const },
];

function FooterAnchor({ href, children }: { href: string; children: React.ReactNode }) {
  const isPath = href.startsWith("/");
  const resolvedHref = isPath ? href : `/${href}`;

  return (
    <a
      href={resolvedHref}
      className="text-[14px] text-white/70 hover:text-brand-orange transition-colors duration-300"
      onClick={(e) => {
        if (href.startsWith("#")) {
          e.preventDefault();
          const id = href.slice(1);
          if (window.location.pathname === "/") {
            if (!id) window.scrollTo({ top: 0, behavior: "smooth" });
            else document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
            window.history.replaceState(null, "", id ? `#${id}` : "/");
          } else {
            window.location.href = `/${href}`;
          }
        }
      }}
    >
      {children}
    </a>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-[#080b26] text-white">
      <div className="container-x py-[clamp(3rem,8vw,5rem)] grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <Link
            to="/"
            className="inline-block transition-transform duration-300 hover:scale-[1.02]"
            aria-label="RevEngine-IQ home"
          >
            <BrandLogo onDark variant="footer" />
          </Link>
          <p className="mt-6 text-[14px] leading-relaxed text-white/55 max-w-sm">
            We don't just book appointments. We create, activate, accelerate, and execute revenue
            pipeline - helping organizations generate qualified opportunities and drive predictable
            revenue growth.
          </p>
          <a
            href={SITE.linkedinCompany}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="RevEngine-IQ on LinkedIn"
            className="mt-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-all duration-300 hover:border-brand-orange hover:bg-brand-orange hover:text-white hover:scale-105 hover:shadow-[0_10px_28px_-12px_rgba(244,122,32,0.7)]"
          >
            <Linkedin className="h-5 w-5" strokeWidth={2} />
          </a>
        </div>

        <div className="md:col-span-3">
          <div className="text-[11px] uppercase tracking-[0.18em] text-white/45 font-semibold">
            Navigate
          </div>
          <ul className="mt-5 space-y-3">
            {NAV.map((n) => (
              <li key={n.href}>
                <FooterAnchor href={n.href}>{n.label}</FooterAnchor>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="text-[11px] uppercase tracking-[0.18em] text-white/45 font-semibold">
            Contact
          </div>
          <ul className="mt-5 space-y-4 text-[14px] text-white/70">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 text-brand-orange shrink-0" />
              <span>
                CEO: {SITE.phone}
                <br />
                WhatsApp: {SITE.whatsapp}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 text-brand-orange shrink-0" />
              <a href={`mailto:${SITE.email}`} className="hover:text-white transition-colors">
                {SITE.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-brand-orange shrink-0" />
              <span>
                {SITE.address}
                <br />
                {SITE.hours}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col sm:flex-row flex-wrap items-center justify-between gap-3 text-[12px] text-white/45">
          <div>© {new Date().getFullYear()} RevEngine-IQ.com - All Rights Reserved.</div>
          <div className="flex flex-wrap gap-4">
            {LEGAL.map((l) => (
              <Link key={l.to} to={l.to} className="hover:text-brand-orange transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
