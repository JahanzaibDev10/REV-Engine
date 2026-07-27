/** Editable service portfolio content — update copy here without touching components. */

export type ServiceCta = {
  label: string;
  href: string;
};

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  reviewAreas?: string[];
  services?: string[];
  checklist?: string[];
  deliverable?: string;
  label?: string;
  quote?: string;
  supportingText?: string;
  cta?: ServiceCta;
};

export type ServiceCategoryData = {
  id: string;
  title: string;
  services: ServiceItem[];
};

export const REVENUE_HERO = {
  eyebrow: "Revenue Intelligence & Recovery",
  heading: "Your next revenue opportunity may already be inside your CRM.",
  description:
    "RevEngine-IQ helps B2B organisations identify dormant opportunities, stalled deals, follow-up gaps and hidden account expansion potential—then provides a practical plan to recover and accelerate that revenue.",
  primaryCta: { label: "Request a Hidden Pipeline Assessment", href: "/contact" },
  secondaryCta: { label: "Explore Revenue Services", href: "/solutions#revenue-portfolio" },
} as const;

export const SERVICE_PORTFOLIO_INTRO = {
  heading: "Complete RevEngine-IQ Service Portfolio",
  subheading:
    "From new pipeline creation to hidden revenue recovery, our services support every stage of the B2B revenue journey.",
} as const;

export const SERVICE_CATEGORIES: ServiceCategoryData[] = [
  {
    id: "entry-assessments",
    title: "Entry-Level Assessments",
    services: [
      {
        id: "hidden-pipeline-assessment",
        title: "Hidden Pipeline Assessment™",
        description:
          "Identify dormant leads, stalled opportunities, missed follow-ups and revenue that may already exist inside your CRM.",
        reviewAreas: [
          "Dormant leads",
          "Stalled opportunities",
          "Missed follow-ups",
          "Pipeline ageing",
          "Potential revenue leakage",
        ],
        cta: { label: "Request an Assessment", href: "/contact" },
      },
      {
        id: "crm-revenue-audit",
        title: "CRM Revenue Optimisation Audit™",
        description:
          "A revenue-focused CRM audit that examines whether your lead, opportunity, activity and forecasting processes are supporting growth.",
        reviewAreas: [
          "Lead response times",
          "MQL conversion",
          "Ageing leads",
          "Stage duration",
          "Stage conversion",
          "Stalled deals",
          "Sales activity compliance",
          "Forecast accuracy",
          "Close-date accuracy",
          "Pipeline coverage",
        ],
        deliverable: "Your Revenue Risk Report",
      },
    ],
  },
  {
    id: "recovery-acceleration",
    title: "Recovery and Acceleration",
    services: [
      {
        id: "revenue-recovery-program",
        title: "Revenue Recovery Program™",
        description:
          "A structured programme designed to uncover and recover qualified revenue opportunities that have become inactive or overlooked.",
      },
      {
        id: "pipeline-reactivation",
        title: "Pipeline Reactivation Program™",
        description:
          "We do more than identify dormant opportunities. We build target lists, re-engage contacts, schedule meetings and help move qualified opportunities back into the active pipeline.",
        checklist: [
          "Audit the CRM",
          "Build prioritised target lists",
          "Re-engage dormant opportunities",
          "Schedule qualified meetings",
          "Return opportunities to active pipeline",
        ],
        label: "Managed Recovery Service",
      },
      {
        id: "pipeline-acceleration",
        title: "Pipeline Acceleration Program™",
        description:
          "A consulting and execution programme for late-stage deals that have remained inactive for approximately 60–180 days.",
        services: [
          "Opportunity review",
          "Stakeholder mapping",
          "Follow-up strategy",
          "Executive outreach campaigns",
          "Deal re-engagement",
        ],
        quote: "We don't only generate pipeline. We help you convert pipeline faster.",
      },
    ],
  },
  {
    id: "core-business",
    title: "Core Business Services",
    services: [
      {
        id: "b2b-lead-generation",
        title: "B2B Lead Generation",
        description:
          "Targeted outbound campaigns designed to connect your sales team with relevant decision-makers and qualified prospects.",
      },
      {
        id: "appointment-setting",
        title: "Appointment Setting",
        description:
          "Structured outreach and qualification designed to place relevant sales conversations directly onto your team's calendar.",
      },
      {
        id: "sdr-as-a-service",
        title: "SDR-as-a-Service",
        description:
          "A flexible outbound sales development function that supports prospecting, outreach, qualification and meeting generation.",
      },
      {
        id: "outbound-pipeline",
        title: "Outbound Pipeline Development",
        description:
          "End-to-end outbound strategy and execution focused on building a more consistent flow of qualified opportunities.",
      },
    ],
  },
  {
    id: "strategic-revenue",
    title: "Strategic Revenue Services",
    services: [
      {
        id: "revenue-execution-assessment",
        title: "Revenue Execution Assessment™",
        description:
          "Evaluate how effectively your team converts strategy, process and technology into measurable sales execution.",
      },
      {
        id: "sales-process-audit",
        title: "Sales Process Audit™",
        description:
          "A structured review of the processes that determine whether pipeline converts into revenue.",
        reviewAreas: [
          "Qualification process",
          "Discovery process",
          "Follow-up process",
          "Handoff process",
          "Proposal process",
        ],
        deliverable: "Revenue Execution Scorecard™",
        supportingText: "Includes prioritised recommendations and an implementation roadmap.",
      },
      {
        id: "forecast-accuracy-review",
        title: "Forecast Accuracy Review™",
        description:
          "Review sales probabilities, close dates, pipeline coverage and forecasting behaviours to identify preventable forecast risk.",
      },
      {
        id: "account-expansion-audit",
        title: "Account Expansion Audit™",
        description:
          "Reveal potential revenue opportunities within existing customer accounts without relying entirely on new customer acquisition.",
        reviewAreas: [
          "Existing customer revenue",
          "Contract renewals",
          "Cross-sell opportunities",
          "Upsell opportunities",
          "Account expansion potential",
        ],
      },
    ],
  },
];

export const AI_REVENUE_SECTION = {
  eyebrow: "AI + Revenue Intelligence",
  heading: "Turn CRM activity into a practical revenue recovery plan.",
  description:
    "RevEngine-IQ combines CRM analysis, pipeline intelligence and targeted execution to identify where revenue may be leaking and what actions can help recover it.",
  analysisAreas: [
    "CRM data quality",
    "Pipeline velocity",
    "Revenue leakage",
    "Dormant opportunities",
    "Follow-up gaps",
    "Forecast accuracy",
  ],
  deliverable: "Revenue Recovery Blueprint™",
  supportingText:
    "A practical 30-60-90 day action plan prioritising the opportunities, process improvements and revenue actions with the greatest potential impact.",
  timeline: [
    { days: "30 Days", label: "Diagnose and prioritise" },
    { days: "60 Days", label: "Reactivate and optimise" },
    { days: "90 Days", label: "Scale and measure" },
  ],
} as const;

export const REVENUE_PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description: "Understand the CRM, pipeline, customers and existing sales process.",
  },
  {
    step: "02",
    title: "Diagnose",
    description:
      "Identify dormant opportunities, process gaps, forecast risk and potential revenue leakage.",
  },
  {
    step: "03",
    title: "Design",
    description: "Create a prioritised Revenue Recovery Blueprint™ and execution roadmap.",
  },
  {
    step: "04",
    title: "Execute",
    description: "Support reactivation, outreach, optimisation and opportunity acceleration.",
  },
] as const;

export const PILOT_PROGRAMME = {
  heading: "Now accepting a limited number of pilot engagements.",
  description:
    "We are currently opening selected Revenue Intelligence and Recovery services to a limited number of B2B organisations. Pilot engagements receive a more collaborative delivery model, direct strategic involvement and customised recommendations.",
  primaryCta: { label: "Apply for a Pilot Engagement", href: "/contact" },
  secondaryCta: { label: "Book a Discovery Call", href: "/contact" },
} as const;
