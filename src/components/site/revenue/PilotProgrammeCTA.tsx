import { PILOT_PROGRAMME } from "@/data/revenue-services";
import { CTASection } from "./CTASection";

export function PilotProgrammeCTA() {
  const { heading, description, primaryCta, secondaryCta } = PILOT_PROGRAMME;

  return (
    <CTASection
      id="pilot-programme"
      heading={heading}
      description={description}
      primaryCta={primaryCta}
      secondaryCta={secondaryCta}
      variant="navy"
    />
  );
}
