import { useState, type FormEvent, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { CONTACT_CONTENT, SITE } from "@/data/site-content";
import { EyebrowLabel, SectionReveal } from "./primitives";

const INDUSTRY_OPTIONS = [
  "Cybersecurity",
  "FinTech",
  "EdTech",
  "Healthcare",
  "SaaS",
  "Professional Services",
  "Other",
];
const INTEREST_OPTIONS = [
  "Revenue Assessment",
  "Hidden Pipeline Assessment",
  "CRM Revenue Optimization Audit",
  "Managed Revenue Recovery",
  "Pipeline Reactivation",
  "Pipeline Acceleration",
  "B2B Lead Generation",
  "Appointment Setting",
  "SDR-as-a-Service",
  "Strategic Revenue Audit",
  "Revenue Recovery Blueprint",
  "Pilot Engagement",
];

export function Contact({ standalone = false }: { standalone?: boolean }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    role: "",
    email: "",
    phone: "",
    industry: INDUSTRY_OPTIONS[0],
    interest: INTEREST_OPTIONS[0],
    message: "",
  });

  const update = (k: string, v: string) => setForm((f: typeof form) => ({ ...f, [k]: v }));
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({
      top: document.getElementById("contact")?.offsetTop ?? 0,
      behavior: "smooth",
    });
  };

  const inputCls =
    "w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-[14px] text-white placeholder:text-white/35 focus:outline-none focus:border-brand-orange focus:bg-white/10 transition-colors";
  const labelCls = "text-[11px] uppercase tracking-[0.15em] text-white/50 font-semibold";

  return (
    <section
      id="contact"
      className={`relative bg-brand-navy overflow-hidden ${
        standalone
          ? "pt-[calc(72px+clamp(2rem,6vw,3rem))] sm:pt-[calc(80px+clamp(2rem,6vw,3rem))] pb-[clamp(3rem,8vw,5rem)]"
          : "py-[clamp(4rem,10vw,9rem)]"
      }`}
    >
      <div className="absolute inset-0 opacity-60 bg-[radial-gradient(900px_500px_at_10%_10%,#1a1f5c_0%,transparent_55%),radial-gradient(700px_400px_at_100%_90%,#F47A20_0%,transparent_60%)]" />
      <div className="container-x relative grid grid-cols-1 lg:grid-cols-12 gap-14">
        <SectionReveal className="lg:col-span-5 text-white">
          <EyebrowLabel>{CONTACT_CONTENT.eyebrow}</EyebrowLabel>
          <h2 className="mt-5 font-display text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.05] text-white text-balance">
            {CONTACT_CONTENT.heading}
          </h2>
          <p className="mt-5 text-[16px] text-white/70 max-w-lg">{CONTACT_CONTENT.description}</p>

          <div className="mt-10 space-y-5">
            {[
              { Icon: Phone, k: "CEO · Kristie Morgan", v: SITE.phone },
              {
                Icon: MessageCircle,
                k: "Mobile · WhatsApp",
                v: `${SITE.whatsapp} (Kristie Morgan)`,
              },
              { Icon: Mail, k: "Email", v: SITE.email },
              { Icon: MapPin, k: "Based in", v: `${SITE.address} · Nationwide service` },
              { Icon: Clock, k: "Hours", v: SITE.hours },
            ].map(({ Icon, k, v }) => (
              <div key={k} className="flex items-start gap-4">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white/5 border border-white/10">
                  <Icon className="h-4 w-4 text-brand-orange" strokeWidth={2} />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-[0.15em] text-white/45">{k}</div>
                  <div className="text-[15px] text-white mt-0.5">{v}</div>
                </div>
              </div>
            ))}
          </div>
        </SectionReveal>

        <SectionReveal className="lg:col-span-7" delay={0.15}>
          <div className="relative rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl p-6 md:p-10">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={submit}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                >
                  <Field label="Full name" required>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      className={inputCls}
                      placeholder="Jane Doe"
                    />
                  </Field>
                  <Field label="Company" required>
                    <input
                      required
                      value={form.company}
                      onChange={(e) => update("company", e.target.value)}
                      className={inputCls}
                      placeholder="Acme Inc."
                    />
                  </Field>
                  <Field label="Role">
                    <input
                      value={form.role}
                      onChange={(e) => update("role", e.target.value)}
                      className={inputCls}
                      placeholder="VP of Sales"
                    />
                  </Field>
                  <Field label="Email" required>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      className={inputCls}
                      placeholder="jane@acme.com"
                    />
                  </Field>
                  <Field label="Phone">
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      className={inputCls}
                      placeholder="(555) 555-0100"
                    />
                  </Field>
                  <Field label="Industry">
                    <select
                      value={form.industry}
                      onChange={(e) => update("industry", e.target.value)}
                      className={inputCls}
                    >
                      {INDUSTRY_OPTIONS.map((o) => (
                        <option key={o} className="bg-brand-navy">
                          {o}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Primary interest" className="sm:col-span-2">
                    <select
                      value={form.interest}
                      onChange={(e) => update("interest", e.target.value)}
                      className={inputCls}
                    >
                      {INTEREST_OPTIONS.map((o) => (
                        <option key={o} className="bg-brand-navy">
                          {o}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Message" className="sm:col-span-2">
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      className={`${inputCls} resize-none`}
                      placeholder="Tell us about your current revenue motion and what you'd like to solve."
                    />
                  </Field>

                  <div className="sm:col-span-2 mt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-4">
                    <p className="text-[12px] text-white/45 max-w-sm order-2 sm:order-1">
                      By submitting, you agree to be contacted by RevEngine-IQ regarding your
                      inquiry.
                    </p>
                    <button
                      type="submit"
                      className="order-1 sm:order-2 w-full sm:w-auto group inline-flex items-center justify-center gap-2 rounded-full bg-brand-orange px-7 py-3.5 text-[14.5px] font-semibold text-white transition-all hover:bg-brand-orange-2 shadow-[0_10px_30px_-10px_rgba(244,122,32,0.55)]"
                    >
                      Request Discovery Call
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="confirm"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="min-h-[400px] flex flex-col items-center justify-center text-center py-12"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.15, type: "spring", stiffness: 200, damping: 15 }}
                    className="grid h-20 w-20 place-items-center rounded-full bg-brand-orange/15 ring-1 ring-brand-orange/40"
                  >
                    <CheckCircle2 className="h-10 w-10 text-brand-orange" strokeWidth={2} />
                  </motion.div>
                  <h3 className="mt-8 font-display text-3xl font-semibold text-white text-balance max-w-md">
                    Thank you — we've received your request.
                  </h3>
                  <p className="mt-4 text-[15px] text-white/70 max-w-md">
                    Kristie will personally follow up within{" "}
                    <span className="text-brand-orange font-semibold">1 business day</span> to
                    schedule your discovery call.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 text-[13px] font-semibold text-white/60 hover:text-white transition-colors"
                  >
                    Submit another request →
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

function Field({
  label,
  required,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="text-[11px] uppercase tracking-[0.15em] text-white/50 font-semibold">
        {label}
        {required && <span className="text-brand-orange"> *</span>}
      </span>
      {children}
    </label>
  );
}
