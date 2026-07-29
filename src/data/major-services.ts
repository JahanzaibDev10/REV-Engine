/** Major service offerings with packages/tiers for dedicated service pages. */

export type ServicePackage = {
  name: string;
  summary: string;
  includes: string[];
  bestFor: string;
  featured?: boolean;
};

export type MajorService = {
  slug: string;
  href: string;
  shortLabel: string;
  title: string;
  eyebrow: string;
  summary: string;
  description: string;
  focuses: string[];
  outcomes: string[];
  packages: ServicePackage[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};

export const SERVICES_OVERVIEW = {
  eyebrow: "Services",
  heading: "Revenue recovery and pipeline improvement — assessed, then executed.",
  description:
    "RevEngine-IQ helps B2B teams find revenue already hiding in the CRM, recover stalled opportunities, tighten the sales process, and accelerate deals that have gone quiet.",
  primaryCta: { label: "Book an Assessment", href: "/#contact" },
  secondaryCta: { label: "Request a Revenue Audit", href: "/#contact" },
} as const;

export const MAJOR_SERVICES: MajorService[] = [
  {
    slug: "revenue-crm-audits",
    href: "/services/revenue-crm-audits",
    shortLabel: "Revenue & CRM Audits",
    title: "Revenue and CRM Audits",
    eyebrow: "Assess before you execute",
    summary:
      "A structured review of your CRM and sales pipeline to surface leakage, stalled deals, and forecast risk.",
    description:
      "We review your company’s CRM and sales pipeline to identify where revenue is being lost, delayed, or misreported — so leadership can act with clarity instead of guesswork.",
    focuses: [
      "Old or ignored leads",
      "Deals stuck in the pipeline",
      "Slow response times",
      "Poor follow-ups",
      "Incorrect sales forecasts",
      "Missed upselling and renewal opportunities",
    ],
    outcomes: [
      "Clear map of pipeline leakage and dormant opportunity value",
      "Prioritized list of recovery and acceleration actions",
      "Forecast accuracy findings leadership can trust",
      "Recommended next engagement: recovery, acceleration, or process redesign",
    ],
    packages: [
      {
        name: "Pulse Audit",
        summary: "Focused CRM and pipeline scan for teams that need a fast diagnostic.",
        includes: [
          "CRM health and hygiene review",
          "Pipeline stage and aging analysis",
          "Top leakage themes and quick wins",
          "90-minute findings readout",
        ],
        bestFor: "Teams seeking a rapid revenue health check",
      },
      {
        name: "Full Revenue Audit",
        summary: "End-to-end CRM, pipeline, forecast, and expansion review.",
        includes: [
          "Everything in Pulse Audit",
          "Follow-up and response-time analysis",
          "Forecast accuracy review",
          "Upsell and renewal opportunity scan",
          "Written findings report + prioritized roadmap",
        ],
        bestFor: "Leadership teams preparing a recovery or acceleration program",
        featured: true,
      },
      {
        name: "Audit + Recovery Blueprint",
        summary: "Audit findings packaged into an executable recovery plan.",
        includes: [
          "Everything in Full Revenue Audit",
          "Target-list and reactivation playbook",
          "Recommended package for managed recovery or acceleration",
          "Implementation sequencing and success metrics",
        ],
        bestFor: "Companies ready to move from insight to execution",
      },
    ],
    primaryCta: { label: "Request a Revenue Audit", href: "/#contact" },
    secondaryCta: { label: "Book an Assessment", href: "/#contact" },
  },
  {
    slug: "revenue-recovery",
    href: "/services/revenue-recovery",
    shortLabel: "Revenue Recovery",
    title: "Revenue Recovery Services",
    eyebrow: "Execution, not just a report",
    summary:
      "Hands-on recovery work that reactivates dormant demand and moves stalled opportunities forward.",
    description:
      "Instead of only delivering a report, our team performs the recovery work — creating target lists, contacting dormant leads, re-engaging stalled opportunities, booking meetings, and helping move deals toward closing.",
    focuses: [
      "Creating target lists from dormant CRM records",
      "Contacting ignored and aged leads",
      "Re-engaging stalled opportunities",
      "Booking qualified meetings",
      "Helping move deals toward closing",
      "Working as an extension of your revenue team",
    ],
    outcomes: [
      "Dormant CRM records turned back into active conversations",
      "Meetings booked from previously ignored pipeline",
      "Clear weekly reporting on outreach, replies, and meetings",
      "A repeatable recovery motion your team can sustain",
    ],
    packages: [
      {
        name: "Recovery Sprint",
        summary: "Time-boxed reactivation campaign against a defined dormant cohort.",
        includes: [
          "Target-list build from CRM export",
          "Messaging and talk-track development",
          "Multi-touch outreach sequence",
          "Meeting booking and handoff notes",
        ],
        bestFor: "Teams with a clear dormant cohort to work first",
      },
      {
        name: "Managed Recovery Program",
        summary: "Ongoing recovery execution across leads, stalled deals, and follow-ups.",
        includes: [
          "Everything in Recovery Sprint",
          "Weekly prioritization and pipeline hygiene",
          "Re-engagement for stalled opportunities",
          "Close-assist support with your AEs",
          "Weekly performance readout",
        ],
        bestFor: "Companies that want recovery work done for them",
        featured: true,
      },
      {
        name: "Recovery + Acceleration Bundle",
        summary: "Combine dormant reactivation with focus on 60–180 day inactive deals.",
        includes: [
          "Everything in Managed Recovery Program",
          "Dedicated inactive-deal acceleration track",
          "Deal review cadence with sales leadership",
          "Expansion opportunity flagging",
        ],
        bestFor: "Organizations with both dormant leads and aged open deals",
      },
    ],
    primaryCta: { label: "Book an Assessment", href: "/#contact" },
    secondaryCta: { label: "Request a Revenue Audit", href: "/#contact" },
  },
  {
    slug: "sales-process-consulting",
    href: "/services/sales-process-consulting",
    shortLabel: "Sales Process Consulting",
    title: "Sales Process Consulting",
    eyebrow: "Scorecard + roadmap",
    summary:
      "A practical review of how your team qualifies, discovers, follows up, proposes, hands off, and closes — with a clear improvement path.",
    description:
      "We review how companies handle the full sales motion, then provide a scorecard and improvement roadmap so process gaps stop quietly draining pipeline.",
    focuses: [
      "Lead qualification",
      "Sales discovery",
      "Follow-ups",
      "Proposals",
      "Team handoffs",
      "Deal closing",
    ],
    outcomes: [
      "Sales process scorecard across critical stages",
      "Documented gaps in qualification, discovery, and follow-up",
      "Improvement roadmap with prioritized fixes",
      "Recommended operating cadence for managers and reps",
    ],
    packages: [
      {
        name: "Process Scorecard",
        summary: "Diagnostic review across the six critical sales stages.",
        includes: [
          "Stakeholder interviews",
          "Call / CRM sample review",
          "Stage-by-stage scorecard",
          "Top process risks and quick wins",
        ],
        bestFor: "Teams that need an objective process baseline",
      },
      {
        name: "Process Redesign Roadmap",
        summary: "Scorecard plus a sequenced plan to fix the motion.",
        includes: [
          "Everything in Process Scorecard",
          "Recommended stage definitions and exit criteria",
          "Follow-up and handoff standards",
          "90-day improvement roadmap",
        ],
        bestFor: "Leaders ready to standardize how revenue is run",
        featured: true,
      },
      {
        name: "Process + Enablement Partner",
        summary: "Roadmap with working sessions to embed new habits.",
        includes: [
          "Everything in Process Redesign Roadmap",
          "Manager coaching sessions",
          "Playbook and talk-track updates",
          "Progress checkpoints over 60–90 days",
        ],
        bestFor: "Teams that need help implementing the roadmap",
      },
    ],
    primaryCta: { label: "Book an Assessment", href: "/#contact" },
    secondaryCta: { label: "View All Services", href: "/services" },
  },
  {
    slug: "pipeline-acceleration",
    href: "/services/pipeline-acceleration",
    shortLabel: "Pipeline Acceleration",
    title: "Pipeline Acceleration",
    eyebrow: "Close what stalled",
    summary:
      "Focused support for deals inactive for 60–180 days — so aged opportunities move again instead of quietly dying.",
    description:
      "This service focuses on deals that have been inactive for 60–180 days and helps the client close them faster through prioritization, re-engagement, and deal-assist execution.",
    focuses: [
      "Identifying 60–180 day inactive deals",
      "Prioritizing deals by value and winnability",
      "Re-engaging stalled stakeholders",
      "Tightening next steps and urgency",
      "Supporting close plans with your sales team",
      "Improving pipeline hygiene as deals move",
    ],
    outcomes: [
      "Aged deals triaged into pursue, nurture, or close-out",
      "Reactivated conversations on high-value opportunities",
      "Faster movement on previously stalled deals",
      "Cleaner pipeline reporting for leadership",
    ],
    packages: [
      {
        name: "Inactive Deal Triage",
        summary: "Classify and prioritize every deal inactive for 60–180 days.",
        includes: [
          "Aging and value analysis",
          "Pursue / nurture / close-out recommendations",
          "Owner and next-step gaps flagged",
          "Leadership triage session",
        ],
        bestFor: "Teams with a bloated open pipeline",
      },
      {
        name: "Acceleration Campaign",
        summary: "Hands-on re-engagement for the highest-value inactive deals.",
        includes: [
          "Everything in Inactive Deal Triage",
          "Stakeholder re-engagement outreach",
          "Meeting booking and deal notes",
          "Weekly acceleration standup",
        ],
        bestFor: "Companies that need aged deals moved this quarter",
        featured: true,
      },
      {
        name: "Acceleration + Close Assist",
        summary: "Campaign support plus close planning with your AEs.",
        includes: [
          "Everything in Acceleration Campaign",
          "Mutual close plans for priority deals",
          "Expansion and renewal flagging",
          "Forecast hygiene recommendations",
        ],
        bestFor: "Organizations pushing a quarter-end or renewal cycle",
      },
    ],
    primaryCta: { label: "Book an Assessment", href: "/#contact" },
    secondaryCta: { label: "Request a Revenue Audit", href: "/#contact" },
  },
];

export function getMajorService(slug: string) {
  return MAJOR_SERVICES.find((service) => service.slug === slug);
}

export const MAJOR_SERVICE_NAV = MAJOR_SERVICES.map((service) => ({
  label: service.shortLabel,
  href: service.href,
}));
