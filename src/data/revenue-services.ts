/** Editable service portfolio content - update copy here without touching components. */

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
    "RevEngine-IQ provides Pipeline Creation, Pipeline Activation, Pipeline Acceleration, and Pipeline Execution services that help organizations generate qualified opportunities, accelerate sales cycles, and drive predictable revenue growth.",
  primaryCta: { label: "Book an Assessment", href: "#contact" },
  secondaryCta: { label: "Request a Revenue Audit", href: "#contact" },
} as const;

export const SERVICE_PAGE_HERO = {
  eyebrow: "Our Services",
  heading: "Create, activate, accelerate, and execute revenue pipeline.",
  description:
    "RevEngine-IQ provides Pipeline Creation, Pipeline Activation, Pipeline Acceleration, and Pipeline Execution services that help organizations generate qualified opportunities, accelerate sales cycles, and drive predictable revenue growth.",
} as const;

export const REVENUE_PROBLEM = {
  eyebrow: "The revenue problem",
  heading: "Most teams chase new demand before fixing what they already have.",
  description:
    "Dormant opportunities, stalled deals, weak follow-up, and inaccurate forecasts quietly erode pipeline every quarter. RevEngine-IQ starts with revenue intelligence, then creates, activates, accelerates, and executes pipeline where it matters most.",
} as const;

export const SERVICE_PORTFOLIO_INTRO = {
  heading: "Complete RevEngine-IQ service portfolio",
  subheading:
    "From entry-level assessments and managed programs to core Pipeline Creation, Activation, Acceleration, and Execution, plus strategic revenue audits built around your CRM and sales process.",
} as const;

export const VALUE_PROPOSITION = {
  eyebrow: "RevEngine-IQ services",
  heading: "We don't just book appointments. We create, activate, accelerate, and execute revenue pipeline.",
  description:
    "RevEngine-IQ provides Pipeline Creation, Pipeline Activation, Pipeline Acceleration, and Pipeline Execution services that help organizations generate qualified opportunities, accelerate sales cycles, and drive predictable revenue growth.",
  sides: [
    {
      id: "create-activate",
      title: "Pipeline Creation & Activation",
      items: [
        "Pipeline Creation develops new sales opportunities through proactive prospect identification and engagement",
        "Prospect list building, account research, and multi-channel outreach",
        "Pipeline Activation transforms potential buyers into qualified sales opportunities",
        "Qualification calls, discovery conversations, and meeting scheduling",
      ],
    },
    {
      id: "accelerate-execute",
      title: "Pipeline Acceleration & Execution",
      items: [
        "Pipeline Acceleration helps qualified opportunities advance more efficiently",
        "Appointment setting, follow-up campaigns, and opportunity nurturing",
        "Pipeline Execution delivers the people, processes, and activities that convert strategy into revenue",
        "SDR execution, CRM management, and performance reporting",
      ],
    },
  ],
} as const;

export const SERVICE_CATEGORIES: ServiceCategoryData[] = [
  {
    id: "entry-assessments",
    title: "Entry-Level Assessments",
    description:
      "Assessment followed by an implementation roadmap - designed to reveal where revenue is leaking before you invest in more outreach.",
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
        cta: { label: "Assess My Pipeline", href: "#contact" },
      },
      {
        id: "crm-revenue-audit",
        title: "CRM Revenue Optimization Audit™",
        description:
          "Most CRM audits focus only on data quality. This engagement focuses on revenue quality - how leads, opportunities, activity, and forecasts support growth.",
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
        cta: { label: "Request a CRM Revenue Audit", href: "#contact" },
      },
    ],
  },
  {
    id: "managed-revenue-programs",
    title: "Managed Revenue Programs",
    description:
      "Customized engagements that move from assessment into execution - reactivation, acceleration, and recovery with hands-on support.",
    services: [
      {
        id: "managed-revenue-recovery",
        title: "Managed Revenue Recovery Service",
        description:
          "Instead of just auditing the pipeline, we do the recovery work - moving from diagnosis into prioritized execution.",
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
        cta: { label: "Discuss a Managed Recovery Program", href: "#contact" },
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
        cta: { label: "Reactivate My Pipeline", href: "#contact" },
      },
      {
        id: "pipeline-acceleration",
        title: "Pipeline Acceleration Program™",
        description:
          "Pipeline Acceleration is the process of increasing the speed, quality, and volume of qualified opportunities progressing through the sales cycle, helping opportunities move toward revenue faster.",
        label: "Customized engagement",
        audience: [
          "CROs",
          "VPs of Sales",
          "Sales Directors",
          "Revenue Operations leaders",
          "Founders with complex B2B sales cycles",
        ],
        services: [
          "Appointment setting",
          "Follow-up campaigns",
          "Opportunity nurturing",
          "Stakeholder engagement",
          "Meeting coordination",
          "Re-engagement campaigns",
        ],
        quote:
          "Pipeline Acceleration helps qualified opportunities advance through the sales process more efficiently, increasing pipeline velocity and revenue potential.",
        supportingText:
          "Outcome: Shorter sales cycles and increased opportunity progression. Outcomes depend on deal quality, timing, and client collaboration.",
        cta: { label: "Accelerate Pipeline", href: "#contact" },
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
        cta: { label: "Start Revenue Recovery", href: "#contact" },
      },
    ],
  },
  {
    id: "core-pipeline-services",
    title: "Core Pipeline Services",
    description:
      "RevEngine-IQ's four core services: Pipeline Creation, Pipeline Activation, Pipeline Acceleration, and Pipeline Execution, focused on measurable revenue outcomes.",
    services: [
      {
        id: "pipeline-creation",
        title: "Pipeline Creation",
        description:
          "Pipeline Creation is the process of identifying, engaging, and generating net-new sales opportunities that do not currently exist in the client's pipeline.",
        label: "Core service",
        services: [
          "Prospect list building",
          "Account research",
          "Cold calling",
          "Email outreach",
          "LinkedIn prospecting",
          "Lead generation",
          "First meetings booked",
        ],
        supportingText:
          "Purpose: To create new opportunities from untapped markets, accounts, and prospects. Outcome: A new opportunity enters the sales pipeline.",
        quote:
          "Pipeline Creation is the development of new sales opportunities through proactive prospect identification and engagement.",
        cta: { label: "Discuss Pipeline Creation", href: "#contact" },
      },
      {
        id: "pipeline-activation",
        title: "Pipeline Activation",
        description:
          "Pipeline Activation is the process of converting targeted prospects into active sales conversations that meet qualification standards and warrant engagement by the sales team.",
        label: "Core service",
        services: [
          "Prospect engagement",
          "Qualification calls",
          "Discovery conversations",
          "Needs identification",
          "Interest validation",
          "Meeting scheduling",
        ],
        supportingText:
          "Purpose: To activate buying interest and turn prospects into qualified opportunities. Outcome: A prospect becomes an active sales opportunity.",
        quote:
          "Pipeline Activation transforms potential buyers into qualified sales opportunities through engagement, qualification, and meaningful sales conversations.",
        cta: { label: "Discuss Pipeline Activation", href: "#contact" },
      },
      {
        id: "pipeline-acceleration-core",
        title: "Pipeline Acceleration",
        description:
          "Pipeline Acceleration is the process of increasing the speed, quality, and volume of qualified opportunities progressing through the sales cycle.",
        label: "Core service",
        services: [
          "Appointment setting",
          "Follow-up campaigns",
          "Opportunity nurturing",
          "Stakeholder engagement",
          "Meeting coordination",
          "Re-engagement campaigns",
        ],
        supportingText:
          "Purpose: To move opportunities toward revenue faster. Outcome: Shorter sales cycles and increased opportunity progression.",
        quote:
          "Pipeline Acceleration helps qualified opportunities advance through the sales process more efficiently, increasing pipeline velocity and revenue potential.",
        cta: { label: "Discuss Pipeline Acceleration", href: "#contact" },
      },
      {
        id: "pipeline-execution",
        title: "Pipeline Execution",
        description:
          "Pipeline Execution is the coordinated implementation of the people, processes, technology, and activities necessary to consistently generate, activate, accelerate, and convert pipeline into revenue.",
        label: "Core service",
        services: [
          "SDR execution",
          "Prospecting campaigns",
          "Qualification workflows",
          "Appointment delivery",
          "CRM management",
          "Sales process adherence",
          "Revenue operations alignment",
          "Performance reporting",
        ],
        supportingText:
          "Purpose: To ensure pipeline strategy produces measurable business outcomes. Outcome: Predictable pipeline generation and revenue growth.",
        quote:
          "Pipeline Execution is the disciplined delivery of sales and prospecting activities that transform pipeline strategy into measurable revenue results.",
        cta: { label: "Discuss Pipeline Execution", href: "#contact" },
      },
    ],
  },
  {
    id: "strategic-revenue",
    title: "Strategic Revenue Services",
    description:
      "Audits and assessments that strengthen execution, forecasting, process, and expansion - customized around your CRM and sales motion.",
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
        cta: { label: "Request a Revenue Assessment", href: "#contact" },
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
        cta: { label: "Audit My Sales Process", href: "#contact" },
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
        cta: { label: "Review My Forecast", href: "#contact" },
      },
      {
        id: "account-expansion-audit",
        title: "Account Expansion Audit™",
        description:
          "New revenue may already exist inside your current customer base - without depending entirely on new customer acquisition.",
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
        cta: { label: "Find Expansion Revenue", href: "#contact" },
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
    "A prioritized 30-, 60-, and 90-day action plan covering immediate recovery opportunities, CRM improvements, follow-up priorities, pipeline acceleration actions, process recommendations, ownership and accountability, and managed-service opportunities. AI supports analysis, prioritization, research, segmentation, and operational efficiency where applicable - it does not automatically make decisions or guarantee revenue.",
  timeline: [
    { days: "30 Days", label: "Immediate recovery priorities" },
    { days: "60 Days", label: "Reactivate and accelerate" },
    { days: "90 Days", label: "Optimize and measure" },
  ],
  cta: { label: "Get a Revenue Recovery Blueprint", href: "#contact" },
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
      "A revenue recovery audit examines your CRM and pipeline for dormant opportunities, stalled deals, follow-up gaps, aging leads, and forecast risk - then prioritizes where recoverable revenue may already exist.",
  },
  {
    question: "How is this different from a normal CRM audit?",
    answer:
      "Traditional CRM audits often focus on data hygiene. Our CRM Revenue Optimization Audit™ focuses on revenue quality: lead management, opportunity progression, activity compliance, and forecast integrity.",
  },
  {
    question: "Do you only provide recommendations?",
    answer:
      "No. Assessments and audits deliver clear findings and roadmaps. Managed programs can also include hands-on execution - reactivation, outreach, meeting scheduling, and pipeline updates.",
  },
  {
    question: "Can RevEngine-IQ execute the recovery strategy?",
    answer:
      "Yes. After an assessment, we can move into managed recovery, Pipeline Activation, Pipeline Acceleration, or Pipeline Execution, customized around your CRM and sales process.",
  },
  {
    question: "Which CRM systems can you work with?",
    answer:
      "We work with common B2B CRM platforms and adapt our process to your existing system, fields, and reporting. Specific tooling is confirmed during discovery.",
  },
  {
    question: "Is this service suitable for small sales teams?",
    answer:
      "Yes. Smaller teams often benefit most from Pipeline Creation and Pipeline Execution support without building a large internal SDR function.",
  },
  {
    question: "What types of opportunities can be reactivated?",
    answer:
      "Typical candidates include dormant leads, stalled late-stage deals, aging opportunities with missing next steps, and accounts that went quiet after earlier engagement - subject to data quality and historical context.",
  },
  {
    question: "Do you guarantee recovered revenue?",
    answer:
      "No. Outcomes depend on pipeline quality, market conditions, offer strength, historical engagement, and client cooperation. We do not guarantee recovered revenue or closed deals.",
  },
  {
    question: "How is Pipeline Acceleration different from Pipeline Creation?",
    answer:
      "Pipeline Creation develops net-new sales opportunities that do not currently exist in the client's pipeline. Pipeline Acceleration increases the speed, quality, and volume of qualified opportunities already progressing through the sales cycle.",
  },
  {
    question: "Can these services be combined across Creation, Activation, Acceleration, and Execution?",
    answer:
      "Yes. Many engagements combine Pipeline Creation, Pipeline Activation, Pipeline Acceleration, and Pipeline Execution as part of a broader revenue program focused on qualified opportunities and predictable growth.",
  },
];

export const SERVICE_NAV = [
  { label: "Hidden Pipeline Assessment", href: "#hidden-pipeline-assessment" },
  { label: "CRM Revenue Optimization Audit", href: "#crm-revenue-audit" },
  { label: "Revenue Recovery", href: "#revenue-recovery-program" },
  { label: "Pipeline Reactivation", href: "#pipeline-reactivation" },
  { label: "Pipeline Acceleration", href: "#pipeline-acceleration" },
  { label: "Pipeline Creation", href: "#pipeline-creation" },
  { label: "Pipeline Activation", href: "#pipeline-activation" },
  { label: "Pipeline Execution", href: "#pipeline-execution" },
  { label: "Strategic Revenue Audits", href: "#strategic-revenue" },
] as const;

export const CATEGORY_NAV = [
  { id: "entry-assessments", label: "Assessments" },
  { id: "managed-revenue-programs", label: "Managed Programs" },
  { id: "core-pipeline-services", label: "Core Pipeline" },
  { id: "strategic-revenue", label: "Strategic Audits" },
  { id: "revenue-ai", label: "Blueprint" },
  { id: "services-faq", label: "FAQ" },
] as const;

export const PILOT_PROGRAMME = {
  heading: "Limited pilot engagements now available.",
  description:
    "Selected revenue intelligence and recovery services are open as customized pilot engagements - assessment followed by an implementation roadmap, with optional managed execution.",
  primaryCta: { label: "Book an Assessment", href: "#contact" },
  secondaryCta: { label: "Request a Revenue Audit", href: "#contact" },
} as const;
