import { Phone, Mail, MapPin, Linkedin } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Industries", href: "#industries" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const scroll = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  return (
    <footer className="relative bg-[#080b26] text-white">
      <div className="container-x py-20 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); scroll("#home"); }}
            className="inline-block transition-transform duration-300 hover:scale-[1.02]"
            aria-label="RevEngine-IQ home"
          >
            <BrandLogo onDark />
          </a>
          <p className="mt-6 text-[14px] leading-relaxed text-white/55 max-w-sm">
            B2B revenue growth consultancy — lead generation, appointment setting, and revenue intelligence for companies serving nationwide.
          </p>
          <a
            href="https://www.linkedin.com/company/rev-engine-iq/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="RevEngine-IQ on LinkedIn"
            className="mt-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/80 transition-all duration-300 hover:border-brand-orange hover:bg-brand-orange hover:text-white hover:scale-105 hover:shadow-[0_10px_28px_-12px_rgba(244,122,32,0.7)]"
          >
            <Linkedin className="h-5 w-5" strokeWidth={2} />
          </a>
        </div>

        <div className="md:col-span-3">
          <div className="text-[11px] uppercase tracking-[0.18em] text-white/45 font-semibold">Navigate</div>
          <ul className="mt-5 space-y-3">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} onClick={(e) => { e.preventDefault(); scroll(n.href); }} className="text-[14px] text-white/70 hover:text-brand-orange transition-colors duration-300">{n.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="text-[11px] uppercase tracking-[0.18em] text-white/45 font-semibold">Contact</div>
          <ul className="mt-5 space-y-4 text-[14px] text-white/70">
            <li className="flex items-start gap-3"><Phone className="mt-0.5 h-4 w-4 text-brand-orange shrink-0" /><span>+1 984 234-5400 · Mobile 919-356-9862</span></li>
            <li className="flex items-start gap-3"><Mail className="mt-0.5 h-4 w-4 text-brand-orange shrink-0" /><a href="mailto:kristie.morgan07@gmail.com" className="hover:text-white transition-colors">kristie.morgan07@gmail.com</a></li>
            <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 text-brand-orange shrink-0" /><span>Lillington, NC 27546 · Mon–Fri · 9am–5pm ET</span></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-wrap items-center justify-between gap-3 text-[12px] text-white/45">
          <div>© {new Date().getFullYear()} RevEngine-IQ. All rights reserved.</div>
          <div>
            Powered by{" "}
            <a href="https://theinnovations.tech" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-brand-orange transition-colors font-semibold">
              The Innovations
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
