/** Editable service portfolio content — update copy here without touching components. */

export type ServiceCta = {
  label: string;
  href: string;
};

export type ServiceSection = {
  title: string;
  items: string[];
};

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  reviewAreas?: string[];
  services?: string[];
  checklist?: string[];
  sections?: ServiceSection[];
  phases?: string[];
  deliverable?: string;
  label?: string;
  quote?: string;
  supportingText?: string;
  audience?: string[];
  cta?: ServiceCta;
};

export type ServiceCategoryData = {
  id: string;
  title: string;
  description?: string;
  services: ServiceItem[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const REVENUE_HERO = {
  eyebrow: "Revenue Intelligence & Execution",
  heading: "Find the revenue already hiding in your pipeline.",
  description:
    "RevEngine-IQ identifies revenue leakage, reactivates dormant opportunities, accelerates stalled deals, and builds new outbound pipeline through a combination of revenue intelligence and hands-on execution.",
  primaryCta: { label: "Request a Revenue Assessment", href: "/contact" },
  secondaryCta: { label: "Explore Our Services", href: "/solutions#revenue-portfolio" },
} as const;

export const SERVICE_PAGE_HERO = {
  eyebrow: "Our Services",
  heading: "Revenue intelligence and execution for modern B2B teams.",
  description:
    "RevEngine-IQ helps companies recover revenue already sitting inside their CRM while also building new outbound pipeline — combining analysis, strategy, and hands-on delivery.",
} as const;

export const REVENUE_PROBLEM = {
  eyebrow: "The revenue problem",
  heading: "Most teams chase new demand before fixing what they already have.",
  description:
    "Dormant opportunities, stalled deals, weak follow-up, and inaccurate forecasts quietly erode pipeline every quarter. RevEngine-IQ starts with revenue intelligence — then executes recovery, acceleration, and outbound generation where it matters most.",
} as const;

export const SERVICE_PORTFOLIO_INTRO = {
  heading: "Complete RevEngine-IQ service portfolio",
  subheading:
    "From entry-level assessments and managed recovery programs to white-glove outbound and strategic revenue audits — built around your CRM and sales process.",
} as const;

export const VALUE_PROPOSITION = {
  eyebrow: "Two sides of RevEngine-IQ",
  heading: "Recover Existing Revenue. Build New Pipeline.",
  description:
    "We combine revenue intelligence, CRM analysis, pipeline recovery, lead generation, appointment setting, and hands-on execution.",
  sides: [
    {
      id: "recover",
      title: "Recover Existing Revenue",
      items: [
        "Identify dormant opportunities",
        "Find stalled deals",
        "Improve CRM follow-up",
        "Increase pipeline velocity",
        "Reveal expansion and renewal opportunities",
      ],
    },
    {
      id: "build",
      title: "Build New Revenue",
      items: [
        "B2B lead generation",
        "Appointment setting",
        "SDR-as-a-Service",
        "Outbound pipeline development",
        "Target account outreach",
      ],
    },
  ],
} as const;

export const SERVICE_CATEGORIES: ServiceCategoryData[] = [
  {
    id: "entry-assessments",
    title: "Entry-Level Assessments",
    description:
      "Assessment followed by an implementation roadmap — designed to reveal where revenue is leaking before you invest in more outreach.",
    services: [
      {
        id: "hidden-pipeline-assessment",
        title: "Hidden Pipeline Assessment™",
        description:
          "Identify dormant leads, stalled opportunities, missing follow-ups, aging deals, and revenue leakage inside your CRM.",
        label: "New service",
        reviewAreas: [
          "Dormant opportunities",
          "Aging leads",
          "Stalled deals",
          "Missing next steps",
          "Follow-up gaps",
          "Pipeline velocity",
          "Potential recoverable revenue",
        ],
        deliverable: "Hidden Pipeline Findings Report",
        cta: { label: "Assess My Pipeline", href: "/contact" },
      },
      {
        id: "crm-revenue-audit",
        title: "CRM Revenue Optimization Audit™",
        description:
          "Most CRM audits focus only on data quality. This engagement focuses on revenue quality — how leads, opportunities, activity, and forecasts support growth.",
        label: "Pilot engagement",
        sections: [
          {
            title: "Lead Management",
            items: [
              "Response times",
              "MQL conversion",
              "Aging leads",
              "Lead ownership",
              "Follow-up consistency",
            ],
          },
          {
            title: "Opportunity Management",
            items: [
              "Stage duration",
              "Stage conversion rates",
              "Stalled deals",
              "Deal aging",
              "Missing next steps",
            ],
          },
          {
            title: "Activity Compliance",
            items: [
              "Calls",
              "Emails",
              "Meetings",
              "Follow-up activities",
              "Next-action documentation",
            ],
          },
          {
            title: "Forecast Integrity",
            items: [
              "Probability accuracy",
              "Close-date accuracy",
              "Pipeline coverage",
              "Deal-stage accuracy",
              "Forecast risk",
            ],
          },
        ],
        deliverable: "Your Revenue Risk Report",
        supportingText:
          "Summarizes revenue leakage, pipeline risks, CRM process gaps, priority opportunities, and recommended corrective actions.",
        cta: { label: "Request a CRM Revenue Audit", href: "/contact" },
      },
    ],
  },
  {
    id: "managed-revenue-programs",
    title: "Managed Revenue Programs",
    description:
      "Customized engagements that move from assessment into execution — reactivation, acceleration, and recovery with hands-on support.",
    services: [
      {
        id: "managed-revenue-recovery",
        title: "Managed Revenue Recovery Service",
        description:
          "Instead of just auditing the pipeline, we do the recovery work — moving from diagnosis into prioritized execution.",
        label: "Managed",
        services: [
          "CRM analysis",
          "Target-list development",
          "Opportunity prioritization",
          "Re-engagement strategy",
          "Outreach execution",
          "Meeting scheduling",
          "Pipeline updates",
          "Recovery reporting",
        ],
        cta: { label: "Discuss a Managed Recovery Program", href: "/contact" },
      },
      {
        id: "pipeline-reactivation",
        title: "Pipeline Reactivation Program™",
        description:
          "Turn dormant opportunities back into active conversations. RevEngine-IQ operates like a focused revenue recovery team.",
        label: "Limited availability",
        quote:
          "Your CRM may already contain opportunities that are easier and less expensive to recover than creating entirely new demand.",
        checklist: [
          "Audit the CRM",
          "Build prioritized target lists",
          "Identify dormant and stalled opportunities",
          "Re-engage inactive prospects",
          "Schedule qualified meetings",
          "Update CRM activity",
          "Push relevant opportunities back into the active pipeline",
        ],
        cta: { label: "Reactivate My Pipeline", href: "/contact" },
      },
      {
        id: "pipeline-acceleration",
        title: "Pipeline Acceleration Program™",
        description:
          "A consulting-and-execution engagement for late-stage deals that have remained inactive or stalled for approximately 60–180 days.",
        label: "Customized engagement",
        audience: [
          "CROs",
          "VPs of Sales",
          "Sales Directors",
          "Revenue Operations leaders",
          "Founders with complex B2B sales cycles",
        ],
        services: [
          "Opportunity review",
          "Deal-risk analysis",
          "Stakeholder mapping",
          "Follow-up strategy",
          "Executive outreach campaigns",
          "Deal re-engagement",
          "Messaging recommendations",
          "Next-step planning",
        ],
        quote: "We don't only generate pipeline. We help you convert existing pipeline faster.",
        supportingText:
          "We do not promise that every stalled opportunity will close — outcomes depend on deal quality, timing, and client collaboration.",
        cta: { label: "Accelerate Stalled Deals", href: "/contact" },
      },
      {
        id: "revenue-recovery-program",
        title: "Revenue Recovery Program™",
        description:
          "A structured engagement combining assessment, prioritization, and execution to uncover and recover qualified revenue opportunities.",
        label: "Pilot engagement",
        phases: [
          "Diagnose revenue leakage",
          "Prioritize recoverable opportunities",
          "Build the recovery strategy",
          "Execute re-engagement",
          "Track meetings and pipeline movement",
          "Deliver performance insights",
        ],
        cta: { label: "Start Revenue Recovery", href: "/contact" },
      },
    ],
  },
  {
    id: "core-revenue-generation",
    title: "Core Revenue Generation Services",
    description:
      "White-glove, managed outbound services that build net-new pipeline with senior oversight.",
    services: [
      {
        id: "b2b-lead-generation",
        title: "B2B Lead Generation",
        description:
          "Precision-targeted outbound designed to put qualified buyers — not tire-kickers — into your funnel.",
        checklist: [
          "Ideal customer profile development",
          "Target-account research",
          "Contact identification",
          "List building",
          "Outreach campaign support",
          "Lead qualification",
        ],
        cta: { label: "Build New Pipeline", href: "/contact" },
      },
      {
        id: "appointment-setting",
        title: "Appointment Setting",
        description:
          "Human-led outreach and qualification that places relevant sales conversations on your team's calendar.",
        checklist: [
          "Prospect research",
          "Outreach",
          "Follow-ups",
          "Qualification",
          "Calendar booking",
          "Meeting handoff",
        ],
        cta: { label: "Build New Pipeline", href: "/contact" },
      },
      {
        id: "sdr-as-a-service",
        title: "SDR-as-a-Service",
        description:
          "Dedicated outbound support that operates as an extension of your revenue team — with CRM discipline and clear reporting.",
        checklist: [
          "Dedicated outbound support",
          "Prospecting",
          "CRM activity",
          "Follow-up sequences",
          "Qualification",
          "Appointment scheduling",
          "Reporting",
        ],
        cta: { label: "Build New Pipeline", href: "/contact" },
      },
      {
        id: "outbound-pipeline",
        title: "Outbound Pipeline Development",
        description:
          "End-to-end outbound strategy and execution focused on a more consistent flow of qualified opportunities.",
        checklist: [
          "ICP and market targeting",
          "Account selection",
          "Messaging development",
          "Multi-touch outreach",
          "Opportunity creation",
          "Pipeline reporting",
        ],
        cta: { label: "Build New Pipeline", href: "/contact" },
      },
    ],
  },
  {
    id: "strategic-revenue",
    title: "Strategic Revenue Services",
    description:
      "Audits and assessments that strengthen execution, forecasting, process, and expansion — customized around your CRM and sales motion.",
    services: [
      {
        id: "revenue-execution-assessment",
        title: "Revenue Execution Assessment™",
        description:
          "Assess how consistently your company converts strategy into sales activity and revenue outcomes.",
        reviewAreas: [
          "Sales roles and responsibilities",
          "Activity standards",
          "Pipeline management",
          "Follow-up execution",
          "CRM usage",
          "Management visibility",
          "Sales accountability",
        ],
        deliverable: "Revenue Execution Scorecard™",
        cta: { label: "Request a Revenue Assessment", href: "/contact" },
      },
      {
        id: "sales-process-audit",
        title: "Sales Process Audit™",
        description:
          "Many companies invest in technology before fixing the process that technology is supposed to support. We analyze the motion that determines whether pipeline converts.",
        reviewAreas: [
          "Qualification process",
          "Discovery process",
          "Follow-up process",
          "Sales handoff process",
          "Proposal process",
          "Closing process",
          "CRM usage",
          "Ownership and accountability",
        ],
        deliverable: "Revenue Execution Scorecard™",
        supportingText:
          "Includes current-state findings, process risks, priority recommendations, an implementation roadmap, and suggested 30-, 60-, and 90-day actions.",
        cta: { label: "Audit My Sales Process", href: "/contact" },
      },
      {
        id: "forecast-accuracy-review",
        title: "Forecast Accuracy Review™",
        description:
          "Help leadership understand which opportunities are credible, which are at risk, and where forecasts may be overstated.",
        reviewAreas: [
          "Opportunity probability",
          "Close dates",
          "Stage definitions",
          "Pipeline coverage",
          "Commit versus best-case forecasting",
          "Deal aging",
          "Forecast consistency",
          "Missing activity",
          "Management visibility",
        ],
        cta: { label: "Review My Forecast", href: "/contact" },
      },
      {
        id: "account-expansion-audit",
        title: "Account Expansion Audit™",
        description:
          "New revenue may already exist inside your current customer base — without depending entirely on new customer acquisition.",
        reviewAreas: [
          "Existing customer revenue",
          "Expansion opportunities",
          "Contract renewals",
          "Cross-sell opportunities",
          "Upsell opportunities",
          "Inactive customer accounts",
          "Product or service adoption gaps",
          "Renewal risks",
        ],
        cta: { label: "Find Expansion Revenue", href: "/contact" },
      },
    ],
  },
];

export const AI_REVENUE_SECTION = {
  eyebrow: "Revenue Intelligence",
  heading: "Revenue Intelligence Before Revenue Execution",
  description:
    "Most providers begin with more outreach. RevEngine-IQ begins by examining where revenue is being lost, delayed, overlooked, or inaccurately forecasted.",
  analysisAreas: [
    "CRM data quality",
    "Pipeline velocity",
    "Revenue leakage",
    "Dormant opportunities",
    "Follow-up gaps",
    "Forecast accuracy",
    "Lead aging",
    "Stage conversion",
    "Customer expansion potential",
  ],
  deliverable: "Revenue Recovery Blueprint™",
  supportingText:
    "A prioritized 30-, 60-, and 90-day action plan covering immediate recovery opportunities, CRM improvements, follow-up priorities, pipeline acceleration actions, process recommendations, ownership and accountability, and managed-service opportunities. AI supports analysis, prioritization, research, segmentation, and operational efficiency where applicable — it does not automatically make decisions or guarantee revenue.",
  timeline: [
    { days: "30 Days", label: "Immediate recovery priorities" },
    { days: "60 Days", label: "Reactivate and accelerate" },
    { days: "90 Days", label: "Optimize and measure" },
  ],
  cta: { label: "Get a Revenue Recovery Blueprint", href: "/contact" },
} as const;

export const REVENUE_PROCESS_STEPS = [
  {
    step: "01",
    title: "Assess",
    description: "Review the CRM, sales process, pipeline, and revenue risks.",
  },
  {
    step: "02",
    title: "Prioritize",
    description: "Identify the most valuable opportunities and operational gaps.",
  },
  {
    step: "03",
    title: "Build the Plan",
    description: "Develop a practical recovery, optimization, or outbound strategy.",
  },
  {
    step: "04",
    title: "Execute",
    description:
      "RevEngine-IQ can support implementation, outreach, reactivation, and pipeline management.",
  },
  {
    step: "05",
    title: "Measure",
    description:
      "Track activity, meetings, pipeline movement, recovery progress, and strategic improvements.",
  },
] as const;

export const SERVICE_FAQS: FaqItem[] = [
  {
    question: "What is a revenue recovery audit?",
    answer:
      "A revenue recovery audit examines your CRM and pipeline for dormant opportunities, stalled deals, follow-up gaps, aging leads, and forecast risk — then prioritizes where recoverable revenue may already exist.",
  },
  {
    question: "How is this different from a normal CRM audit?",
    answer:
      "Traditional CRM audits often focus on data hygiene. Our CRM Revenue Optimization Audit™ focuses on revenue quality: lead management, opportunity progression, activity compliance, and forecast integrity.",
  },
  {
    question: "Do you only provide recommendations?",
    answer:
      "No. Assessments and audits deliver clear findings and roadmaps. Managed programs can also include hands-on execution — reactivation, outreach, meeting scheduling, and pipeline updates.",
  },
  {
    question: "Can RevEngine-IQ execute the recovery strategy?",
    answer:
      "Yes. After an assessment, we can move into managed recovery, pipeline reactivation, acceleration, or outbound generation — customized around your CRM and sales process.",
  },
  {
    question: "Which CRM systems can you work with?",
    answer:
      "We work with common B2B CRM platforms and adapt our process to your existing system, fields, and reporting. Specific tooling is confirmed during discovery.",
  },
  {
    question: "Is this service suitable for small sales teams?",
    answer:
      "Yes. Smaller teams often benefit most from recovering existing pipeline and adding focused outbound support without building a large internal SDR function.",
  },
  {
    question: "What types of opportunities can be reactivated?",
    answer:
      "Typical candidates include dormant leads, stalled late-stage deals, aging opportunities with missing next steps, and accounts that went quiet after earlier engagement — subject to data quality and historical context.",
  },
  {
    question: "Do you guarantee recovered revenue?",
    answer:
      "No. Outcomes depend on pipeline quality, market conditions, offer strength, historical engagement, and client cooperation. We do not guarantee recovered revenue or closed deals.",
  },
  {
    question: "How is pipeline acceleration different from lead generation?",
    answer:
      "Lead generation creates net-new conversations. Pipeline acceleration focuses on late-stage or stalled opportunities already in your CRM — helping convert existing pipeline faster.",
  },
  {
    question: "Can these services be combined with appointment setting?",
    answer:
      "Yes. Many engagements combine recovery or acceleration with white-glove appointment setting and outbound pipeline development as part of a broader revenue program.",
  },
];

export const SERVICE_NAV = [
  { label: "Hidden Pipeline Assessment", href: "/solutions#hidden-pipeline-assessment" },
  { label: "CRM Revenue Optimization Audit", href: "/solutions#crm-revenue-audit" },
  { label: "Revenue Recovery", href: "/solutions#revenue-recovery-program" },
  { label: "Pipeline Reactivation", href: "/solutions#pipeline-reactivation" },
  { label: "Pipeline Acceleration", href: "/solutions#pipeline-acceleration" },
  { label: "B2B Lead Generation", href: "/solutions#b2b-lead-generation" },
  { label: "Appointment Setting", href: "/solutions#appointment-setting" },
  { label: "SDR-as-a-Service", href: "/solutions#sdr-as-a-service" },
  { label: "Strategic Revenue Audits", href: "/solutions#strategic-revenue" },
] as const;

export const CATEGORY_NAV = [
  { id: "entry-assessments", label: "Assessments" },
  { id: "managed-revenue-programs", label: "Managed Programs" },
  { id: "core-revenue-generation", label: "Lead Generation" },
  { id: "strategic-revenue", label: "Strategic Audits" },
  { id: "revenue-ai", label: "Blueprint" },
  { id: "services-faq", label: "FAQ" },
] as const;

export const PILOT_PROGRAMME = {
  heading: "Limited pilot engagements now available.",
  description:
    "Selected revenue intelligence and recovery services are open as customized pilot engagements — assessment followed by an implementation roadmap, with optional managed execution.",
  primaryCta: { label: "Request a Revenue Assessment", href: "/contact" },
  secondaryCta: { label: "Book a Strategy Call", href: "/contact" },
} as const;
