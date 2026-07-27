import { SERVICE_FAQS } from "@/data/revenue-services";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { EyebrowLabel, SectionReveal } from "../primitives";

export function ServicesFaq() {
  return (
    <section
      id="services-faq"
      className="relative scroll-mt-[96px] bg-brand-ivory py-[clamp(4rem,10vw,9rem)]"
      aria-labelledby="services-faq-heading"
    >
      <div className="container-x">
        <SectionReveal className="max-w-2xl">
          <EyebrowLabel>FAQ</EyebrowLabel>
          <h2
            id="services-faq-heading"
            className="mt-5 font-display text-[clamp(2rem,5vw,3rem)] font-semibold leading-[1.06] text-brand-navy text-balance"
          >
            Common questions about revenue recovery and execution.
          </h2>
        </SectionReveal>

        <SectionReveal className="mx-auto mt-10 max-w-3xl" delay={0.08}>
          <Accordion type="single" collapsible className="w-full rounded-2xl border border-brand-navy/10 bg-white px-5 sm:px-7">
            {SERVICE_FAQS.map((faq, i) => (
              <AccordionItem key={faq.question} value={`faq-${i}`} className="border-brand-navy/10">
                <AccordionTrigger className="text-[15px] font-semibold text-brand-navy hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[14px] leading-relaxed text-brand-ink/70">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </SectionReveal>
      </div>
    </section>
  );
}
