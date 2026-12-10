export type ListingCategory =
  | "micro-business"
  | "vertical-saas"
  | "operations"
  | "education";

export type ListingStatus = "live" | "beta" | "template";

export type ProductShape = "standalone-app" | "nuvola-addon" | "hybrid";

export type InstallMode =
  | "nuvola-addon"
  | "amos-module"
  | "amos-template"
  | "vertical-deployment";

export interface InstallMethod {
  id: string;
  label: string;
  summary: string;
  steps: string[];
  snippetTitle?: string;
  snippet?: string;
  actionLabel?: string;
  actionUrl?: string;
}

export interface ImplementationGuide {
  mode: InstallMode;
  modeLabel: string;
  timeToLive: string;
  audience: string;
  prerequisites: string[];
  primaryActionLabel: string;
  primaryActionUrl: string;
  methods: InstallMethod[];
}

export interface CommercialListing {
  slug: string;
  nuvolaSlug?: string;
  name: string;
  tagline: string;
  description: string;
  category: ListingCategory;
  status: ListingStatus;
  productShape: ProductShape;
  builder: string;
  pricingLabel: string;
  billingModel: string;
  launchUrl?: string;
  liveAppUrl?: string;
  checkoutUrl?: string;
  landingPageUrl?: string;
  promoBadge?: string | null;
  docsUrl?: string;
  agentCardUrl?: string;
  source?: "amos-catalog" | "nuvola-sync" | "amos-offerings-sync";
  capabilities: string[];
  governedRails: string[];
  implementation: ImplementationGuide;
}

export interface NuvolaCatalogItem {
  slug: string;
  name: string;
  version?: string;
  author?: string;
  description?: string;
  tier?: string;
  billing_model?: string;
  monthly_price_cents?: number;
  member_monthly_price_cents?: number;
  platform_fee_bps?: number;
  platform_verified?: boolean;
  launchable?: boolean;
  has_assistant_tools?: boolean;
  install_url?: string;
  agent_card_url?: string | null;
  scopes_requested?: string[];
  tools?: Array<{
    name?: string;
    description?: string;
    required_scopes?: string[];
  }>;
}

export interface AmosOfferingRecord {
  app_slug?: string;
  marketplace_slug?: string;
  site_slug?: string;
  name?: string;
  pricing_label?: string;
  primary_amount_cents?: number;
  currency?: string;
  interval?: string;
  stripe_product_id?: string;
  stripe_price_id?: string;
  payment_link_id?: string;
  checkout_url?: string;
  allow_promotion_codes?: boolean;
  promo_badge?: string | null;
  landing_page_url?: string;
  live_app_url?: string;
  builder?: string;
  repo_url?: string | null;
  category?: ListingCategory;
}

export const CATEGORY_LABELS: Record<ListingCategory, string> = {
  "micro-business": "Micro-Businesses",
  "vertical-saas": "Vertical SaaS",
  operations: "Operations & CRM",
  education: "Education & Add-ons",
};

const WHITEPAPER_URL =
  "https://github.com/amos-labs/.github/blob/main/WHITEPAPER.md";
const NUVOLA_ADDONS_URL = "https://classen.nuvolaacademy.com/addons";
const DEFAULT_NUVOLA_FEED_URL =
  "https://classen.nuvolaacademy.com/addons/catalog.json";
export const DEFAULT_AMOS_OFFERINGS_URL =
  "https://raw.githubusercontent.com/amos-labs/amos-apps/main/offerings.json";

function makeNuvolaAddonListing(opts: {
  slug: string;
  nuvolaSlug: string;
  name: string;
  tagline: string;
  description: string;
  builder: string;
  pricingLabel: string;
  productShape: ProductShape;
  status: ListingStatus;
  audience: string;
  liveAppUrl: string;
  scopes: string[];
  mcpTools: string[];
  examplePrompt: string;
  capabilities: string[];
  governedRails: string[];
}): CommercialListing {
  return {
    slug: opts.slug,
    nuvolaSlug: opts.nuvolaSlug,
    name: opts.name,
    tagline: opts.tagline,
    description: opts.description,
    category: "education",
    status: opts.status,
    productShape: opts.productShape,
    builder: opts.builder,
    pricingLabel: opts.pricingLabel,
    billingModel: "Nuvola Stripe Checkout · 80/20 Creator Ledger",
    launchUrl: NUVOLA_ADDONS_URL,
    liveAppUrl: opts.liveAppUrl,
    agentCardUrl: `${opts.liveAppUrl}/.well-known/agent.json`,
    docsUrl: WHITEPAPER_URL,
    source: "amos-catalog",
    capabilities: opts.capabilities,
    governedRails: opts.governedRails,
    implementation: {
      mode: "nuvola-addon",
      modeLabel:
        opts.productShape === "hybrid"
          ? "Nuvola Add-on · Standalone UI + SSO"
          : "Nuvola Add-on · In-Platform",
      timeToLive: "~2 minutes",
      audience: opts.audience,
      prerequisites: [
        "Active Classen-Buck or Nuvola Academy login",
        `Granted read/write scopes: ${opts.scopes.join(", ")}`,
      ],
      primaryActionLabel: "Try Live Preview",
      primaryActionUrl: opts.liveAppUrl,
      methods: [
        {
          id: "live-preview",
          label: "Try Live App Now",
          summary:
            "Open the live hosted workspace directly in interactive Demo/Preview mode, or launch via signed HS256 SSO from your Nuvola Academy Add-ons tab.",
          steps: [
            `Open the live workspace at ${opts.liveAppUrl} to test the full interactive UI immediately.`,
            "To connect to your real Nuvola Academy roster/courses, enable this add-on inside Nuvola Academy (/addons).",
            "Nuvola hands off a signed HS256 SSO token to /nuvola/launch with zero separate password.",
          ],
          actionLabel: "Open Live App",
          actionUrl: opts.liveAppUrl,
        },
        {
          id: "nuvola-install",
          label: "Enable in Nuvola Academy",
          summary:
            "Turn on directly inside your Nuvola Academy Add-ons tab with zero separate password — signed HS256 SSO handles identity automatically.",
          steps: [
            "Sign in to your Nuvola Academy account (for example, Classen-Buck).",
            "Open Add-ons from the left sidebar and locate this listing.",
            "Review plain-English scopes, subscribe if paid, and click Open — Nuvola hands off a signed HS256 SSO session.",
          ],
          actionLabel: "Open Nuvola Add-ons",
          actionUrl: NUVOLA_ADDONS_URL,
        },
        {
          id: "nuvola-mcp",
          label: "Use Inside Ask Nuvola (MCP)",
          summary: `Exposes scoped MCP tools (${opts.mcpTools.join(", ")}) directly to Ask Nuvola and AMOS MCP clients.`,
          steps: [
            "Enable this add-on in your Nuvola Academy Add-ons catalog.",
            `Ask Nuvola or any connected AMOS agent discovers the tools via ${opts.liveAppUrl}/.well-known/agent.json and /api/nuvola/mcp.`,
            "Every write or outbound action stays inside the human approval queue with a SHA-256 audit receipt.",
          ],
          snippetTitle: "Example Ask Nuvola / AI prompt",
          snippet: opts.examplePrompt,
          actionLabel: "Inspect Agent Card (agent.json)",
          actionUrl: `${opts.liveAppUrl}/.well-known/agent.json`,
        },
      ],
    },
  };
}

const DEFAULT_CATALOG: CommercialListing[] = [
  {
    slug: "study-assistant",
    nuvolaSlug: "study_assistant",
    name: "Study Assistant (syllabus.)",
    tagline:
      "Adaptive study plans, knowledge maps, and guided drills for Nuvola Academy members.",
    description:
      "Built as a standalone Next.js micro-business hosted on AMOS and wired into the Nuvola Add-ons marketplace via signed HS256 SSO handoff and MCP Assistant tools. Academies can enable it site-wide or members can subscribe individually with automated 80/20 creator payouts.",
    category: "education",
    status: "live",
    productShape: "hybrid",
    builder: "Lydia Barkley",
    pricingLabel: "$9/mo member · $49/mo academy",
    billingModel: "Stripe Checkout + Creator Payout Ledger",
    launchUrl: NUVOLA_ADDONS_URL,
    docsUrl: WHITEPAPER_URL,
    source: "amos-catalog",
    capabilities: [
      "Signed HS256 single sign-on from Nuvola Academy",
      "Adaptive syllabus generation & module teaching",
      "MCP tools: get_study_plan & record_practice_focus",
    ],
    governedRails: [
      "Scoped HS256 JWT (launch vs MCP separation)",
      "Academy & member subscription isolation",
      "Automated creator earnings ledger",
    ],
    implementation: {
      mode: "nuvola-addon",
      modeLabel: "Nuvola Add-on · Standalone UI + SSO",
      timeToLive: "~2 minutes",
      audience: "Nuvola Academy members & training coordinators",
      prerequisites: [
        "Active Classen-Buck or Nuvola Academy login",
        "Member subscription ($9/mo) or Academy-wide license ($49/mo)",
      ],
      primaryActionLabel: "Open Nuvola Add-ons",
      primaryActionUrl: NUVOLA_ADDONS_URL,
      methods: [
        {
          id: "nuvola-member",
          label: "Enable in Nuvola Academy",
          summary:
            "Subscribe and launch directly from your Nuvola Academy sidebar with zero separate password.",
          steps: [
            "Sign in to your Nuvola Academy account (for example, Classen-Buck).",
            "Open Add-ons from the left navigation sidebar.",
            "Select Study Assistant (syllabus.), complete Stripe Checkout ($9/mo member or $49/mo academy), and click Open — Nuvola hands off a signed HS256 SSO session automatically.",
          ],
          actionLabel: "Go to Nuvola Add-ons",
          actionUrl: NUVOLA_ADDONS_URL,
        },
        {
          id: "nuvola-mcp",
          label: "Use Inside Ask Nuvola (MCP)",
          summary:
            "Once enabled, Ask Nuvola can read your study plan and log practice drills directly through scoped MCP tools.",
          steps: [
            "Enable Study Assistant in your Nuvola Academy Add-ons tab.",
            "Open Ask Nuvola in your dashboard and ask it to build or review your weekly study focus.",
            "Nuvola calls get_study_plan and record_practice_focus using a scoped, short-lived token.",
          ],
          snippetTitle: "Example Ask Nuvola prompt",
          snippet: `Build me a 14-day study plan for my upcoming TCOLE courses using Study Assistant, and log my weakest topics so we can drill them every Monday.`,
        },
      ],
    },
  },
  {
    slug: "ceu-gap-report",
    nuvolaSlug: "ceu_gap_report",
    name: "CEU Gap Report",
    tagline:
      "Instant continuing-education gap analysis and mandated-course matching for academies.",
    description:
      "First-party Nuvola Add-on exercising the full plain-English consent, signed call-token, scope enforcement, and invocation audit pipeline against real academy compliance and TCOLE cycle data.",
    category: "education",
    status: "live",
    productShape: "nuvola-addon",
    builder: "Nuvola Networks",
    pricingLabel: "Free",
    billingModel: "Included for Nuvola Academies",
    launchUrl: NUVOLA_ADDONS_URL,
    docsUrl: WHITEPAPER_URL,
    source: "amos-catalog",
    capabilities: [
      "Member CEU progress & missing mandated topic readout",
      "Academy-wide compliance overview for corp admins",
      "Catalog course recommendations closing each gap",
    ],
    governedRails: [
      "Read-only scopes (members.read, courses.read, compliance.read)",
      "Per-corporation consent & instant kill switch",
      "Full invocation latency & outcome audit log",
    ],
    implementation: {
      mode: "nuvola-addon",
      modeLabel: "Nuvola Add-on · Free",
      timeToLive: "< 1 minute",
      audience: "Nuvola Academy members & department training admins",
      prerequisites: [
        "Active Nuvola Academy member or corporation admin account",
      ],
      primaryActionLabel: "Launch in Nuvola Add-ons",
      primaryActionUrl: NUVOLA_ADDONS_URL,
      methods: [
        {
          id: "member-run",
          label: "Run as a Member",
          summary:
            "Check your exact remaining TCOLE/POST credit hours and required courses in one click.",
          steps: [
            "Sign in to your Nuvola Academy account and click Add-ons in the left sidebar.",
            "Click CEU Gap Report and review the plain-English read-only scope summary.",
            "Open the report to see missing hours, mandated topics, and direct enroll links for courses that close each gap.",
          ],
          actionLabel: "Open Nuvola Add-ons",
          actionUrl: NUVOLA_ADDONS_URL,
        },
        {
          id: "admin-consent",
          label: "Enable for an Agency / Academy",
          summary:
            "Corporation admins can inspect roster-wide compliance and revoke add-on access at any time.",
          steps: [
            "Open Add-ons as a Nuvola corporation administrator.",
            "Grant corporation-level read-only consent (members.read, courses.read, compliance.read).",
            "View agency-wide gap summaries and audit every invocation in the Add-on activity log.",
          ],
          actionLabel: "Manage Academy Add-ons",
          actionUrl: NUVOLA_ADDONS_URL,
        },
      ],
    },
  },
  makeNuvolaAddonListing({
    slug: "nuvola-promo-prep",
    nuvolaSlug: "promo_prep",
    name: "Promotional Exam & Sergeant/Detective Prep Coach",
    tagline:
      "Timed mock Sergeant, Lieutenant, Detective, and TCOLE proficiency exams with oral-board drills.",
    description:
      "Standalone study workspace plugged into Nuvola Academy via signed HS256 SSO and scoped MCP tools. Generates statutory multiple-choice drills (Texas Penal Code, CCP, Constitutional Search & Seizure) and structured oral-board rubrics.",
    builder: "Nuvola Networks",
    pricingLabel: "$19/mo member · $79/mo agency",
    productShape: "hybrid",
    status: "live",
    audience: "Peace officers preparing for promotion & agency training divisions",
    liveAppUrl: "https://amos-labs-nuvola-promo-prep.custom.amoslabs.com",
    scopes: ["members.read", "courses.read", "member_data.write"],
    mcpTools: ["get_promo_readiness", "generate_mock_quiz", "record_exam_attempt"],
    examplePrompt:
      "Check my Sergeant promotional readiness via Promo Prep and generate a 10-question Texas Penal Code & Search-and-Seizure timed quiz on my weakest topics.",
    capabilities: [
      "Sergeant, Lieutenant, Detective & TCOLE Proficiency tracks",
      "Timed statutory quizzes with instant Texas code rationales",
      "Oral-board scenario drills & 5-axis readiness radar",
    ],
    governedRails: [
      "RFC 7519 HS256 SSO + scoped Bearer MCP tokens",
      "Agent-readable /.well-known/agent.json, /llms.txt & /agent-context.md",
      "Immutable SHA-256 approval & study receipt log",
    ],
  }),
  makeNuvolaAddonListing({
    slug: "nuvola-audit-pack",
    nuvolaSlug: "audit_pack",
    name: "Chief & Training Coordinator Audit Pack",
    tagline:
      "1-click TCOLE/POST inspection binders, roster compliance readiness, and approved officer nudges.",
    description:
      "Purpose-built for Police Chiefs, Sheriffs, and Training Coordinators. Compiles print-ready and downloadable TCOLE/POST inspection binders, flags expiring licenses and missing mandated topics, and parks officer reminder nudges in a coordinator approval queue.",
    builder: "Nuvola Networks",
    pricingLabel: "$49/mo per agency",
    productShape: "nuvola-addon",
    status: "live",
    audience: "Police Chiefs, Sheriffs, and department Training Coordinators",
    liveAppUrl: "https://amos-labs-nuvola-audit-pack.custom.amoslabs.com",
    scopes: ["members.read", "courses.read", "compliance.read"],
    mcpTools: [
      "get_agency_compliance_summary",
      "generate_inspection_binder",
      "draft_officer_nudge",
    ],
    examplePrompt:
      "Run get_agency_compliance_summary for our department, generate our Q4 TCOLE Inspection Binder, and draft reminder nudges for any officer under 30 cycle hours for my approval.",
    capabilities: [
      "Roster-wide TCOLE cycle readiness & mandated course matrix",
      "1-click printable & Markdown/JSON inspection binder with SHA-256 hash",
      "Coordinator approval queue for officer compliance reminders",
    ],
    governedRails: [
      "Strict read-only Nuvola scopes (never mutates external HR systems)",
      "Zero auto-send: coordinator approval required before any nudge fires",
      "Full agent discovery card (/.well-known/agent.json)",
    ],
  }),
  makeNuvolaAddonListing({
    slug: "nuvola-ce-passport",
    nuvolaSlug: "ce_passport",
    name: "Multi-State Lateral & Out-of-State CE Passport",
    tagline:
      "Crosswalk completed Nuvola/TCOLE certificates against target state POST reciprocity rules.",
    description:
      "Built for lateral transfers and multi-state peace officers. Maps completed Nuvola certificates against 10 state POST rules (MO, OK, AR, LA, NM, CO, FL, GA, TN, AZ) and assembles officer-approved filing packets.",
    builder: "Nuvola Networks",
    pricingLabel: "$9/mo member · $29 filing packet",
    productShape: "hybrid",
    status: "live",
    audience: "Multi-state peace officers & lateral transfers",
    liveAppUrl: "https://amos-labs-nuvola-ce-passport.custom.amoslabs.com",
    scopes: ["members.read", "courses.read", "compliance.read"],
    mcpTools: [
      "check_state_reciprocity",
      "assemble_post_packet",
      "list_filing_packets",
    ],
    examplePrompt:
      "Check how my completed Classen-Buck TCOLE certificates map to Missouri POST reciprocity rules and assemble a draft filing packet for my review.",
    capabilities: [
      "10-state POST approval route & hour crosswalk explorer",
      "Printable & downloadable reciprocity filing packets (.md / .json)",
      "Officer approval gate before any external POST submission",
    ],
    governedRails: [
      "Signed Nuvola HS256 launch & MCP scope enforcement",
      "Never auto-files with a state POST without officer sign-off",
      "Agent-readable /.well-known/agent.json & /agent-context.md",
    ],
  }),
  makeNuvolaAddonListing({
    slug: "nuvola-roll-call",
    nuvolaSlug: "roll_call",
    name: "Roll-Call Briefing & Shift Training Generator",
    tagline:
      "5-minute printable roll-call briefings, 3-question shift sign-off quizzes, and attendance logs.",
    description:
      "Equips Patrol Sergeants and Field Training Officers with fast 5-minute roll-call scripts on legislative updates, use of force, crisis intervention, and policy refreshers — plus officer sign-off quizzes and CSV/Markdown attendance rosters.",
    builder: "Nuvola Networks",
    pricingLabel: "$29/mo supervisor · $79/mo department",
    productShape: "nuvola-addon",
    status: "live",
    audience: "Patrol Sergeants, FTOs, and Training Coordinators",
    liveAppUrl: "https://amos-labs-nuvola-roll-call.custom.amoslabs.com",
    scopes: ["members.read", "courses.read", "member_data.write"],
    mcpTools: [
      "list_roll_call_briefings",
      "generate_shift_briefing",
      "record_shift_attendance",
    ],
    examplePrompt:
      "Draft a 5-minute roll-call briefing and 3-question shift quiz on warrantless vehicle searches and park it in my supervisor approval queue.",
    capabilities: [
      "Print-ready 5-minute supervisor scripts with statutory citations",
      "Interactive 3-question officer sign-off quiz & attendance roster export",
      "Supervisor approval gate before publishing briefings to shifts",
    ],
    governedRails: [
      "Nuvola HS256 SSO + scoped Bearer MCP enforcement",
      "Supervisor sign-off required before squad rollout",
      "Immutable shift attendance & approval receipts",
    ],
  }),
  makeNuvolaAddonListing({
    slug: "nuvola-instructor-studio",
    nuvolaSlug: "instructor_studio",
    name: "Instructor Course Studio & Demand Radar",
    tagline:
      "Turn live officer course demand into TCOLE-compliant lesson plans and exam banks.",
    description:
      "Connects law enforcement SMEs to live Nuvola learner course demand gaps, scaffolds TCOLE-structured syllabi, timed modules, and 10-question exam banks, and runs a 4-gate compliance check before queuing for Nuvola review.",
    builder: "Nuvola Networks",
    pricingLabel: "$19/mo instructor · Free for active Pool SMEs",
    productShape: "hybrid",
    status: "live",
    audience: "Law enforcement SMEs & Nuvola Instructor Pool contributors",
    liveAppUrl: "https://amos-labs-nuvola-instructor-studio.custom.amoslabs.com",
    scopes: ["courses.read", "member_data.write"],
    mcpTools: [
      "get_course_demand_radar",
      "scaffold_tcole_syllabus",
      "queue_course_submission",
    ],
    examplePrompt:
      "Show me the top unfulfilled TCOLE course requests in the Demand Radar and scaffold a 4-hour lesson plan and 10-question exam bank for the #1 topic.",
    capabilities: [
      "Live TCOLE/POST learner demand radar with estimated pool revenue share",
      "Interactive syllabus, learning objectives & exam bank studio",
      "4-gate TCOLE compliance meter + approval-gated Nuvola review submission",
    ],
    governedRails: [
      "Never auto-publishes courses without explicit instructor approval",
      "Nuvola HS256 SSO + scoped MCP contract",
      "Agent-readable /.well-known/agent.json, /llms.txt & /agent-context.md",
    ],
  }),
  {
    slug: "amos-rfp-radar",
    name: "RFP Opportunity Radar & Bid-Prep Desk",
    tagline:
      "Automated SAM.gov & municipal RFP polling, amendment tracking, attachment evidence, and Go/No-Go briefs.",
    description:
      "Powered directly by AMOS Managed Platform's 11 built-in rfp_research MCP tools and 4 deterministic automation templates (rfp_opportunity_monitor, rfp_amendment_monitor, rfp_evidence_monitor, rfp_research_dispatch), paired with a standalone visual bid board and principal Go/No-Go approval queue.",
    category: "micro-business",
    status: "live",
    productShape: "standalone-app",
    builder: "AMOS Labs",
    pricingLabel: "$199/mo growth · $399/mo GovCon",
    billingModel: "AMOS Managed Platform + Stripe Connect",
    launchUrl: "https://amos-labs-amos-rfp-radar.custom.amoslabs.com",
    liveAppUrl: "https://amos-labs-amos-rfp-radar.custom.amoslabs.com",
    checkoutUrl: "https://buy.stripe.com/4gM14ngCMbS32lRbYB5os05",
    landingPageUrl: "https://platform.custom.amoslabs.com/s/rfp-radar",
    agentCardUrl:
      "https://amos-labs-amos-rfp-radar.custom.amoslabs.com/.well-known/agent.json",
    docsUrl: WHITEPAPER_URL,
    source: "amos-catalog",
    capabilities: [
      "Scheduled SAM.gov & portal opportunity polling by NAICS/keywords",
      "Automatic amendment detection & notice attachment collection",
      "Company-profile Go/No-Go research briefs parked for principal approval",
    ],
    governedRails: [
      "4 deterministic, proof-receipted AMOS platform automation templates",
      "Principal approval gate before any bid dispatch or external submit",
      "Full agent discovery card (/.well-known/agent.json) + /api/mcp",
    ],
    implementation: {
      mode: "amos-module",
      modeLabel: "Standalone App + Live Platform Engine",
      timeToLive: "~5 minutes",
      audience: "GovCon firms, contractors, agencies, and training academies",
      prerequisites: [
        "AMOS workspace account (app.amoslabs.com)",
        "Company NAICS codes & capability profile",
      ],
      primaryActionLabel: "Launch in AMOS Apps",
      primaryActionUrl: "https://app.amoslabs.com/apps",
      methods: [
        {
          id: "ai-mcp",
          label: "Activate via AMOS AI (MCP Prompt)",
          summary:
            "AMOS Managed Platform already ships the 4 deterministic RFP templates — paste this prompt to activate monitoring on your NAICS profile immediately.",
          steps: [
            "Open AMOS Desktop, Claude, or Codex connected to https://platform.custom.amoslabs.com/mcp.",
            "Paste the prompt below with your NAICS codes and target keywords.",
            "Review matched RFPs, amendments, and Go/No-Go briefs in your AMOS approval inbox or standalone RFP Radar UI.",
          ],
          snippetTitle: "Activate AMOS RFP Radar templates",
          snippet: `Install the AMOS RFP Radar automation pack for our company:
1. Enable rfp_opportunity_monitor (poll_rfp_search) for our NAICS codes on a daily schedule.
2. Enable rfp_amendment_monitor and rfp_evidence_monitor for all tracked notices.
3. Route rfp_research_dispatch Go/No-Go briefs to my approval queue before any bid action.`,
          actionLabel: "Open AMOS App Launcher",
          actionUrl: "https://app.amoslabs.com/apps",
        },
        {
          id: "standalone-deploy",
          label: "Deploy Standalone Bid Board UI",
          summary:
            "Deploy the dedicated visual bid-board frontend (`amos-rfp-radar`) into your AMOS tenant via amos.yaml so your whole team can inspect opportunities and approve dispatches.",
          steps: [
            "Connect your AMOS workspace to amos-rfp-radar via amos.yaml.",
            "Set NEXT_PUBLIC_STRIPE_CHECKOUT_URL if reselling to GovCon clients.",
            "Launch directly from app.amoslabs.com/apps.",
          ],
          snippetTitle: "Deploy amos-rfp-radar on AMOS",
          snippet: `/company create "GovCon Bid Desk" govcon-bid-desk
# Deploy amos-rfp-radar via amos.yaml -> appears in app.amoslabs.com/apps`,
          actionLabel: "Sign In to AMOS Cloud",
          actionUrl: "https://app.amoslabs.com/login",
        },
      ],
    },
  },
  {
    slug: "amos-crm-marketing",
    name: "AMOS CRM & Marketing Funnel",
    tagline:
      "Standalone governed CRM, lead capture, email campaigns, and first-party Stripe attribution app.",
    description:
      "Clean standalone UI (`amos-crm-funnel`) decoupled from core platform infrastructure — operates on top of AMOS collections, native SES sending domains, and Stripe Connect conversion tracking so any operator or agency can run or resell their own CRM/funnel stack.",
    category: "operations",
    status: "live",
    productShape: "standalone-app",
    builder: "AMOS Labs",
    pricingLabel: "Included with AMOS · $79/mo standalone",
    billingModel: "AMOS Managed Platform + Stripe Connect",
    launchUrl: "https://amos-labs-amos-crm-funnel.custom.amoslabs.com",
    liveAppUrl: "https://amos-labs-amos-crm-funnel.custom.amoslabs.com",
    checkoutUrl: "https://buy.stripe.com/9B63cvaeocW7bWr9Qt5os02",
    landingPageUrl: "https://platform.custom.amoslabs.com/s/amos-crm-funnel",
    agentCardUrl:
      "https://amos-labs-amos-crm-funnel.custom.amoslabs.com/.well-known/agent.json",
    docsUrl: WHITEPAPER_URL,
    source: "amos-catalog",
    capabilities: [
      "4-stage visual deal pipeline & lead capture forms",
      "Governed SES email campaigns with mandatory human approval gate",
      "First-party visitor attribution tied directly to Stripe Connect MRR",
    ],
    governedRails: [
      "PostgreSQL FORCE RLS per business tenant",
      "Human approval gate on every outward email campaign",
      "Agent-readable /.well-known/agent.json + live /api/mcp",
    ],
    implementation: {
      mode: "amos-module",
      modeLabel: "Standalone App · AMOS Launcher + MCP",
      timeToLive: "~5 minutes",
      audience: "Operators, agencies, and micro-business owners on AMOS",
      prerequisites: [
        "AMOS account (free to start at app.amoslabs.com)",
        "AMOS Desktop, Claude, Codex, or CLI connected to AMOS MCP",
      ],
      primaryActionLabel: "Launch in AMOS Apps",
      primaryActionUrl: "https://app.amoslabs.com/apps",
      methods: [
        {
          id: "ai-mcp",
          label: "Operate via AI (MCP Prompt)",
          summary:
            "Every AMOS CRM instance exposes /api/mcp (list_leads, upsert_lead, draft_campaign, get_funnel_metrics) plus /.well-known/agent.json.",
          steps: [
            "Open AMOS Desktop, Claude, or Codex connected to AMOS MCP.",
            "Paste the prompt below to capture leads, check funnel attribution, and draft follow-up campaigns.",
            "Approve outbound campaigns from the CRM UI or your AMOS approval inbox.",
          ],
          snippetTitle: "Copy-paste AMOS CRM AI prompt",
          snippet: `Use AMOS CRM & Marketing Funnel to review all leads quiet for 30+ days, summarize pipeline value by acquisition source, and draft a re-engagement campaign parked in my approval queue.`,
          actionLabel: "Open AMOS App Launcher",
          actionUrl: "https://app.amoslabs.com/apps",
        },
        {
          id: "cli",
          label: "Provision via AMOS CLI",
          summary:
            "Spin up a dedicated business tenant and monitor leads/revenue straight from your terminal.",
          steps: [
            "Authenticate the AMOS CLI with micro-business write scopes.",
            "Create a dedicated tenant for your CRM/funnel business.",
            "Check live revenue, sites, and pending outreach approvals from your portfolio inbox.",
          ],
          snippetTitle: "AMOS CLI commands",
          snippet: `./agent --login-mcp amos
/company create "My Growth Desk" my-growth-desk
/company portfolio
/inbox sync`,
          actionLabel: "Download AMOS Desktop",
          actionUrl: "https://amoslabs.com/downloads",
        },
      ],
    },
  },
  {
    slug: "law-firm-matter-kit",
    name: "Law Firm Intake & Matter Desk",
    tagline:
      "Client intake portal, conflict-check checklists, engagement-letter approval queue, and Stripe retainers.",
    description:
      "Turnkey standalone AMOS micro-business (`amos-law-intake`) for solo and small law firms — with a public `/intake` portal, Bar conflict screening, partner-approved engagement letters, and a repeatable multi-tenant path to resell legal workflows to peer firms on Stripe Connect.",
    category: "micro-business",
    status: "live",
    productShape: "standalone-app",
    builder: "AMOS Labs",
    pricingLabel: "$149/mo solo · $299/mo small firm",
    billingModel: "Standalone AMOS App + Stripe Connect",
    launchUrl: "https://amos-labs-amos-law-intake.custom.amoslabs.com",
    liveAppUrl: "https://amos-labs-amos-law-intake.custom.amoslabs.com",
    checkoutUrl: "https://buy.stripe.com/28EaEXfyI7BN0dJ1jX5os00",
    landingPageUrl: "https://platform.custom.amoslabs.com/s/law-intake-desk",
    agentCardUrl:
      "https://amos-labs-amos-law-intake.custom.amoslabs.com/.well-known/agent.json",
    docsUrl: WHITEPAPER_URL,
    source: "amos-catalog",
    capabilities: [
      "Branded public /intake portal + interactive partner triage board",
      "Conflict-check checklist drawer with timestamped receipts",
      "Partner approval queue for engagement letters & Stripe retainer links",
    ],
    governedRails: [
      "Strict per-firm PostgreSQL FORCE RLS",
      "Zero external client sends without partner approval",
      "Agent-readable /.well-known/agent.json + /api/mcp (4 tools)",
    ],
    implementation: {
      mode: "amos-template",
      modeLabel: "Standalone App · Deploy & Resell",
      timeToLive: "~10 minutes",
      audience: "Solo/small law firms (2–20 attorneys) & legal-tech operators",
      prerequisites: [
        "AMOS workspace account",
        "Stripe Connect Express onboarding for online retainer links",
      ],
      primaryActionLabel: "Deploy on AMOS",
      primaryActionUrl: "https://app.amoslabs.com/register",
      methods: [
        {
          id: "firm-prompt",
          label: "Operate for Your Firm (MCP Prompt)",
          summary:
            "Runs client intake triage, conflict checks, and partner-approved engagement follow-ups through /api/mcp.",
          steps: [
            "Deploy amos-law-intake into an isolated firm tenant (visible in app.amoslabs.com/apps).",
            "Share your branded /intake URL with prospective clients.",
            "Let your AMOS agent run conflict checklists and park draft engagement letters for partner approval.",
          ],
          snippetTitle: "Copy-paste Law Firm Desk AI prompt",
          snippet: `Check all new client intakes in Law Firm Intake & Matter Desk, run conflict checks against existing clients and opposing parties, and queue draft engagement letters with our retainer link for partner approval.`,
          actionLabel: "Start Free AMOS Account",
          actionUrl: "https://app.amoslabs.com/register",
        },
        {
          id: "resell",
          label: "Package & Resell to Peer Firms",
          summary:
            "Clone your firm's proven workflow into fresh isolated tenants for peer law firms billed over Stripe Connect.",
          steps: [
            "Complete Stripe Connect Express onboarding inside your AMOS operator tenant.",
            "Provision one isolated tenant per client firm via /company create.",
            "Track MRR and health across every firm from /company portfolio.",
          ],
          snippetTitle: "Clone per-firm tenant via AMOS CLI",
          snippet: `/company create "Partner Firm Tenant" partner-firm-law
/company portfolio`,
          actionLabel: "Request White-Label Rollout",
          actionUrl:
            "mailto:rick@amoslabs.com?subject=Law%20Firm%20Vertical%20on%20AMOS",
        },
      ],
    },
  },
  {
    slug: "amos-invoice-recovery",
    name: "Estimate & Invoice Recovery Desk",
    tagline:
      "Chase stale contractor estimates and 15/30/60-day overdue invoices with owner-approved nudges.",
    description:
      "Built for roofing, HVAC, plumbing, electrical, and field-service shops (`amos-invoice-recovery`). Connects to QuickBooks/Stripe receivables, calculates recovery ROI, drafts polite-to-firm SMS/email nudges, and waits for one-click owner approval before anything sends.",
    category: "micro-business",
    status: "live",
    productShape: "standalone-app",
    builder: "AMOS Labs",
    pricingLabel: "$99/mo starter · $199/mo pro shop",
    billingModel: "Standalone AMOS App + Stripe Connect",
    launchUrl: "https://amos-labs-amos-invoice-recovery.custom.amoslabs.com",
    liveAppUrl: "https://amos-labs-amos-invoice-recovery.custom.amoslabs.com",
    checkoutUrl: "https://buy.stripe.com/4gM7sL86g8FR9Oj1jX5os01",
    landingPageUrl: "https://platform.custom.amoslabs.com/s/invoice-recovery-desk",
    agentCardUrl:
      "https://amos-labs-amos-invoice-recovery.custom.amoslabs.com/.well-known/agent.json",
    docsUrl: WHITEPAPER_URL,
    source: "amos-catalog",
    capabilities: [
      "15/30/60+ day aging receivables & stale estimate tracker",
      "Interactive Recovery ROI calculator + payment-link nudges",
      "Owner approval queue & SHA-256 dispatch receipts",
    ],
    governedRails: [
      "Never sends a collection message without owner approval",
      "Per-shop tenant isolation & encrypted QuickBooks/Stripe vault",
      "Agent-readable /.well-known/agent.json + /api/mcp (4 tools)",
    ],
    implementation: {
      mode: "amos-module",
      modeLabel: "Standalone App · Trades Cash Recovery",
      timeToLive: "~5 minutes",
      audience: "Roofing, HVAC, plumbing, electrical & field-service owners",
      prerequisites: [
        "AMOS workspace account",
        "QuickBooks or Stripe invoice export / connection",
      ],
      primaryActionLabel: "Launch in AMOS Apps",
      primaryActionUrl: "https://app.amoslabs.com/apps",
      methods: [
        {
          id: "ai-mcp",
          label: "Run Daily Recovery via AMOS AI",
          summary:
            "Use AMOS MCP (list_overdue_invoices, draft_recovery_nudge, get_recovery_metrics) to prepare daily cash-recovery nudges automatically.",
          steps: [
            "Open Estimate & Invoice Recovery Desk from app.amoslabs.com/apps.",
            "Run the prompt below (or schedule it every Monday/Thursday at 8am).",
            "Approve & dispatch queued payment-link reminders in one click.",
          ],
          snippetTitle: "Copy-paste Cash Recovery AI prompt",
          snippet: `List all overdue invoices over 15 days and stale estimates over 14 days in Estimate & Invoice Recovery Desk, draft tailored payment-link follow-ups, and park them in my approval queue.`,
          actionLabel: "Open AMOS App Launcher",
          actionUrl: "https://app.amoslabs.com/apps",
        },
      ],
    },
  },
  {
    slug: "amos-ceu-concierge",
    name: "CEU & License Renewal Concierge",
    tagline:
      "Multi-profession license tracking, credit-hour gap alerts, and audit-ready renewal binders.",
    description:
      "Clones Nuvola's proven compliance gap engine into non-law-enforcement regulated professions (`amos-ceu-concierge`): Nurses, CPAs, Realtors, Insurance Producers, EMS, and licensed trades — with printable audit binders and approval-gated renewal reminders.",
    category: "micro-business",
    status: "live",
    productShape: "standalone-app",
    builder: "AMOS Labs",
    pricingLabel: "$29/mo individual · $149/mo firm",
    billingModel: "Standalone AMOS App + Stripe Connect",
    launchUrl: "https://amos-labs-amos-ceu-concierge.custom.amoslabs.com",
    liveAppUrl: "https://amos-labs-amos-ceu-concierge.custom.amoslabs.com",
    checkoutUrl: "https://buy.stripe.com/28EcN55Y83lx4tZ8Mp5os03",
    landingPageUrl: "https://platform.custom.amoslabs.com/s/ceu-concierge",
    agentCardUrl:
      "https://amos-labs-amos-ceu-concierge.custom.amoslabs.com/.well-known/agent.json",
    docsUrl: WHITEPAPER_URL,
    source: "amos-catalog",
    capabilities: [
      "Multi-state profession tracking (Nursing, CPA, Real Estate, Insurance, Trades)",
      "Real-time CE hour & mandatory ethics/specialty topic gap math",
      "Printable & Markdown/JSON audit-ready renewal binders",
    ],
    governedRails: [
      "Approval-gated staff renewal reminder emails",
      "Immutable compliance receipt log",
      "Agent-readable /.well-known/agent.json + /api/mcp (4 tools)",
    ],
    implementation: {
      mode: "amos-module",
      modeLabel: "Standalone App · Multi-Profession CE",
      timeToLive: "~5 minutes",
      audience: "Nurses, CPAs, Realtors, Insurance firms, clinics & trades",
      prerequisites: ["AMOS workspace account"],
      primaryActionLabel: "Launch in AMOS Apps",
      primaryActionUrl: "https://app.amoslabs.com/apps",
      methods: [
        {
          id: "ai-mcp",
          label: "Audit Licenses via AMOS AI",
          summary:
            "Track every team member's license expiration and generate audit-ready renewal packets via /api/mcp.",
          steps: [
            "Open CEU & License Renewal Concierge from app.amoslabs.com/apps.",
            "Add your licenses or upload completed CE certificates.",
            "Ask AMOS to flag anyone expiring within 60 days and compile their renewal binder.",
          ],
          snippetTitle: "Copy-paste Compliance Concierge prompt",
          snippet: `Run calculate_ce_gap across all tracked licenses expiring within 60 days, generate an audit-ready renewal binder, and queue friendly reminder emails for my approval.`,
          actionLabel: "Open AMOS App Launcher",
          actionUrl: "https://app.amoslabs.com/apps",
        },
      ],
    },
  },
  {
    slug: "amos-winback-engine",
    name: "Review, Quote & Missed-Call Win-Back Engine",
    tagline:
      "Turn completed jobs into 5-star Google reviews, revive 30-day dead quotes, and catch missed calls.",
    description:
      "Built for local service businesses and marketing agencies (`amos-winback-engine`). Combines a Monday pipeline scorecard with three approval-gated outreach queues: Google review requests, 30-day dead-quote win-back sequences, and instant missed-call follow-ups.",
    category: "micro-business",
    status: "live",
    productShape: "standalone-app",
    builder: "AMOS Labs",
    pricingLabel: "$79/mo per location",
    billingModel: "Standalone AMOS App + Stripe Connect",
    launchUrl: "https://amos-labs-amos-winback-engine.custom.amoslabs.com",
    liveAppUrl: "https://amos-labs-amos-winback-engine.custom.amoslabs.com",
    checkoutUrl: "https://buy.stripe.com/3cIbJ1dqA7BNf8D1jX5os04",
    landingPageUrl: "https://platform.custom.amoslabs.com/s/winback-engine",
    agentCardUrl:
      "https://amos-labs-amos-winback-engine.custom.amoslabs.com/.well-known/agent.json",
    docsUrl: WHITEPAPER_URL,
    source: "amos-catalog",
    capabilities: [
      "Completed-job Google review request queue",
      "30-day dead-quote win-back offer sequences",
      "Missed-call instant text-back log & Monday pipeline scorecard",
    ],
    governedRails: [
      "100% owner-approved outbound customer SMS/email",
      "Multi-location agency tenant isolation",
      "Agent-readable /.well-known/agent.json + /api/mcp (4 tools)",
    ],
    implementation: {
      mode: "amos-module",
      modeLabel: "Standalone App · Local Service Growth",
      timeToLive: "~5 minutes",
      audience: "Local service SMBs & marketing agencies",
      prerequisites: [
        "AMOS workspace account",
        "Google Business Profile review URL",
      ],
      primaryActionLabel: "Launch in AMOS Apps",
      primaryActionUrl: "https://app.amoslabs.com/apps",
      methods: [
        {
          id: "ai-mcp",
          label: "Run Weekly Win-Back via AMOS AI",
          summary:
            "Automate your Monday pipeline scorecard and queue review & dead-quote outreach via /api/mcp.",
          steps: [
            "Open Win-Back Engine from app.amoslabs.com/apps.",
            "Schedule the prompt below every Monday morning.",
            "Click Approve & Send on drafted SMS/emails to generate governed receipts.",
          ],
          snippetTitle: "Copy-paste Monday Win-Back prompt",
          snippet: `Generate our Monday Pipeline Scorecard from Win-Back Engine, queue Google review requests for all jobs completed last week, and draft win-back offers for 30-day dead quotes for my approval.`,
          actionLabel: "Open AMOS App Launcher",
          actionUrl: "https://app.amoslabs.com/apps",
        },
      ],
    },
  },
  {
    slug: "roofline",
    name: "Roofline — Roofing Operations",
    tagline:
      "Field estimating, quote generation, and job operations tailored for roofing contractors.",
    description:
      "Production vertical SaaS running live on AMOS Managed Platform for commercial and residential roofing teams. Demonstrates how a complete standalone vertical app with its own UI runs isolated on AMOS cloud infrastructure and can be licensed to peer contractors.",
    category: "vertical-saas",
    status: "live",
    productShape: "standalone-app",
    builder: "AMOS Labs",
    pricingLabel: "Commercial deployment",
    billingModel: "Hosted AMOS Vertical App",
    launchUrl: "https://amoslabs.com/developers",
    docsUrl: WHITEPAPER_URL,
    source: "amos-catalog",
    capabilities: [
      "Automated roofing quote & proposal workflows",
      "Supplier catalog & job pipeline tracking",
      "Dedicated AMOS-hosted container & custom domain",
    ],
    governedRails: [
      "Dedicated tenant isolation & RBAC scopes",
      "Digest-pinned ECS release deploys",
      "Plumbline verification receipts",
    ],
    implementation: {
      mode: "vertical-deployment",
      modeLabel: "Managed Vertical SaaS · Dedicated Instance",
      timeToLive: "Same-day provisioning",
      audience: "Roofing contractors & trade vertical resellers",
      prerequisites: [
        "Company domain (optional) & supplier price sheet",
        "QuickBooks or Stripe account for invoicing",
      ],
      primaryActionLabel: "Request Dedicated Instance",
      primaryActionUrl:
        "mailto:rick@amoslabs.com?subject=Roofline%20Deployment%20Request",
      methods: [
        {
          id: "request-instance",
          label: "Deploy for Your Roofing Company",
          summary:
            "Roofline provisions as an isolated, white-labeled standalone app with your own domain, supplier catalog, and quote pipeline.",
          steps: [
            "Request a dedicated Roofline deployment (we provision your isolated tenant and custom domain).",
            "Upload your supplier price sheet and connect QuickBooks/Stripe.",
            "Launch Roofline directly from app.amoslabs.com/apps with owner approval on every customer send.",
          ],
          actionLabel: "Request Roofline Onboarding",
          actionUrl:
            "mailto:rick@amoslabs.com?subject=Roofline%20Deployment%20Request",
        },
        {
          id: "clone-trade",
          label: "Build a Similar Trade Vertical",
          summary:
            "Use the exact same AMOS deploy manifest pattern (amos.yaml) to host and resell an HVAC, plumbing, or electrical vertical SaaS.",
          steps: [
            "Add an amos.yaml manifest and /.well-known/agent.json to your vertical app repo.",
            "Deploy directly from your AI client using AMOS MCP deploy tools.",
            "Provision isolated multi-tenant workspaces and bill wholesale/retail over Stripe Connect.",
          ],
          snippetTitle: "Minimal amos.yaml vertical deploy manifest",
          snippet: `name: my-trade-os
services:
  - name: web
    dockerfile: Dockerfile
    public: true
    port: 3000
    health_check:
      path: /api/health`,
          actionLabel: "Read Build & Resell Guide",
          actionUrl: "https://amoslabs.com/developers",
        },
      ],
    },
  },
  {
    slug: "smilewise",
    name: "SmileWise — Dental Practice OS",
    tagline:
      "Practice management, patient communications, and operational intelligence for dental groups.",
    description:
      "Vertical operating system built for dental groups on AMOS infrastructure with strict tenant isolation, governed AI workflows, and compliant operational tooling.",
    category: "vertical-saas",
    status: "live",
    productShape: "standalone-app",
    builder: "Nuvola Networks",
    pricingLabel: "Enterprise / Practice plan",
    billingModel: "Hosted AMOS Vertical App",
    launchUrl: "https://amoslabs.com/developers",
    docsUrl: WHITEPAPER_URL,
    source: "amos-catalog",
    capabilities: [
      "Practice operations & multi-location dashboards",
      "Governed AI workflows with human approval floors",
      "Dedicated secrets vault & audited data boundaries",
    ],
    governedRails: [
      "Tenant-isolated PostgreSQL & encrypted vault",
      "No ambient credential exposure to AI models",
      "Audited approval gates on external actions",
    ],
    implementation: {
      mode: "vertical-deployment",
      modeLabel: "Managed Vertical SaaS · Multi-Location",
      timeToLive: "Guided clinical onboarding",
      audience: "Dental practices, DSOs, and regulated healthcare operators",
      prerequisites: [
        "Practice group onboarding call for tenant & vault provisioning",
      ],
      primaryActionLabel: "Request Practice Onboarding",
      primaryActionUrl:
        "mailto:rick@amoslabs.com?subject=SmileWise%20Practice%20Onboarding",
      methods: [
        {
          id: "practice-onboarding",
          label: "Onboard Your Dental Group",
          summary:
            "Each dental group gets an isolated database boundary, encrypted credential vault, and multi-location approval workflow.",
          steps: [
            "Request practice group provisioning so your dedicated AMOS environment and vault are configured.",
            "Connect your existing practice systems under scoped, audited permissions.",
            "Roll out treatment-planning and patient communication workflows with mandatory staff approval gates.",
          ],
          actionLabel: "Request SmileWise Onboarding",
          actionUrl:
            "mailto:rick@amoslabs.com?subject=SmileWise%20Practice%20Onboarding",
        },
        {
          id: "architecture",
          label: "Review the Governed Architecture",
          summary:
            "Inspect how AMOS enforces PostgreSQL FORCE RLS, approval gates, and proof receipts for regulated industries.",
          steps: [
            "Read the AMOS Technical White Paper covering tenant isolation and Plumbline verification receipts.",
            "Review the Security & Trust disclosures on amoslabs.com/security.",
            "Schedule an architecture walkthrough for your own regulated vertical.",
          ],
          actionLabel: "Read Technical White Paper",
          actionUrl: WHITEPAPER_URL,
        },
      ],
    },
  },
];

function formatCentsPrice(cents?: number): string | null {
  if (!cents || cents <= 0) return null;
  const dollars = cents / 100;
  return Number.isInteger(dollars) ? `$${dollars}/mo` : `$${dollars.toFixed(2)}/mo`;
}

export function formatNuvolaPricingLabel(item: NuvolaCatalogItem): string | null {
  if (item.tier === "free" || item.billing_model === "free") {
    return "Free";
  }

  const includeMember = item.billing_model !== "corp_subscription";
  const includeCorp = item.billing_model !== "member_subscription";
  const memberPrice = includeMember
    ? formatCentsPrice(item.member_monthly_price_cents)
    : null;
  const corpPrice = includeCorp
    ? formatCentsPrice(item.monthly_price_cents)
    : null;

  if (memberPrice && corpPrice) {
    return `${memberPrice} member · ${corpPrice} academy`;
  }
  if (memberPrice) {
    return `${memberPrice} member`;
  }
  if (corpPrice) {
    return `${corpPrice} academy`;
  }
  if (
    typeof item.monthly_price_cents === "number" ||
    typeof item.member_monthly_price_cents === "number"
  ) {
    return "Free";
  }
  return null;
}

export function nuvolaItemToCommercialListing(
  item: NuvolaCatalogItem,
  fallbackInstallUrl = NUVOLA_ADDONS_URL,
): CommercialListing {
  const normalizedSlug = `nuvola-${item.slug.replace(/_/g, "-")}`;
  const pricingLabel = formatNuvolaPricingLabel(item) ?? "Free";

  const installUrl = item.install_url || fallbackInstallUrl;
  const scopes = item.scopes_requested ?? [];
  const toolNames = (item.tools ?? [])
    .map((t) => t.name)
    .filter((n): n is string => Boolean(n));

  return {
    slug: normalizedSlug,
    nuvolaSlug: item.slug,
    name: item.name,
    tagline:
      item.description?.split(".")[0]?.trim() ||
      "Published Nuvola Academy Add-on synced directly from Nuvola.",
    description:
      item.description ||
      "Published Nuvola Academy Add-on available inside member and academy Add-ons dashboards.",
    category: "education",
    status: "live",
    productShape: item.launchable ? "hybrid" : "nuvola-addon",
    builder: item.author || "Nuvola Networks",
    pricingLabel,
    billingModel:
      item.tier === "free"
        ? "Included for Nuvola Academies"
        : "Nuvola Stripe Checkout · Creator Payout Ledger",
    launchUrl: installUrl,
    docsUrl: WHITEPAPER_URL,
    agentCardUrl: item.agent_card_url ?? undefined,
    source: "nuvola-sync",
    capabilities:
      toolNames.length > 0
        ? toolNames.map((t) => `MCP tool: ${t}`)
        : ["Signed HS256 Nuvola Academy Add-on"],
    governedRails: [
      scopes.length > 0
        ? `Scoped Nuvola permissions: ${scopes.join(", ")}`
        : "Per-academy consent & instant kill switch",
      "Signed HS256 JWT launch & MCP isolation",
      "Synced live from Nuvola Academy catalog",
    ],
    implementation: {
      mode: "nuvola-addon",
      modeLabel: item.launchable
        ? "Nuvola Add-on · Standalone UI + SSO"
        : "Nuvola Add-on · In-Platform",
      timeToLive: "~2 minutes",
      audience: "Nuvola Academy members & agency training coordinators",
      prerequisites: ["Active Nuvola Academy login"],
      primaryActionLabel: "Open Nuvola Add-ons",
      primaryActionUrl: installUrl,
      methods: [
        {
          id: "nuvola-sync-install",
          label: "Enable in Nuvola Academy",
          summary:
            "Synced live from Nuvola Academy — enable or subscribe directly from your academy Add-ons sidebar.",
          steps: [
            "Sign in to your Nuvola Academy account.",
            "Open Add-ons from the left sidebar and locate this add-on.",
            "Approve plain-English permissions and click Open to launch via signed HS256 SSO.",
          ],
          actionLabel: "Open Nuvola Add-ons",
          actionUrl: installUrl,
        },
      ],
    },
  };
}

export function mergeNuvolaCatalog(
  baseCatalog: CommercialListing[],
  nuvolaItems: NuvolaCatalogItem[],
  installUrl = NUVOLA_ADDONS_URL,
): CommercialListing[] {
  if (!Array.isArray(nuvolaItems) || nuvolaItems.length === 0) {
    return baseCatalog;
  }

  const merged = baseCatalog.map((item) => ({ ...item }));
  const byNuvolaSlug = new Map<string, number>();
  merged.forEach((item, idx) => {
    if (item.nuvolaSlug) byNuvolaSlug.set(item.nuvolaSlug, idx);
  });

  for (const live of nuvolaItems) {
    if (!live || typeof live.slug !== "string" || typeof live.name !== "string") {
      continue;
    }
    const existingIdx = byNuvolaSlug.get(live.slug);
    if (existingIdx !== undefined) {
      const existing = merged[existingIdx];
      const livePricingLabel = formatNuvolaPricingLabel(live);
      merged[existingIdx] = {
        ...existing,
        status: "live",
        source: "nuvola-sync",
        pricingLabel: livePricingLabel ?? existing.pricingLabel,
        launchUrl: live.install_url || existing.launchUrl,
        agentCardUrl: live.agent_card_url ?? existing.agentCardUrl,
      };
    } else {
      merged.push(nuvolaItemToCommercialListing(live, installUrl));
    }
  }

  return merged;
}

export function amosOfferingToCommercialListing(
  offering: AmosOfferingRecord,
): CommercialListing | null {
  const slug =
    (typeof offering.marketplace_slug === "string" &&
    offering.marketplace_slug.trim()
      ? offering.marketplace_slug.trim()
      : undefined) ??
    (typeof offering.app_slug === "string" && offering.app_slug.trim()
      ? offering.app_slug.trim()
      : undefined);
  const name =
    typeof offering.name === "string" && offering.name.trim()
      ? offering.name.trim()
      : undefined;
  const liveAppUrl =
    typeof offering.live_app_url === "string" && offering.live_app_url.trim()
      ? offering.live_app_url.trim().replace(/\/+$/, "")
      : undefined;

  if (!slug || !name || !liveAppUrl) {
    return null;
  }

  const checkoutUrl =
    typeof offering.checkout_url === "string" && offering.checkout_url.trim()
      ? offering.checkout_url.trim()
      : undefined;
  const landingPageUrl =
    typeof offering.landing_page_url === "string" &&
    offering.landing_page_url.trim()
      ? offering.landing_page_url.trim()
      : undefined;
  const pricingLabel =
    typeof offering.pricing_label === "string" && offering.pricing_label.trim()
      ? offering.pricing_label.trim()
      : formatCentsPrice(offering.primary_amount_cents) ?? "Free";
  const builder =
    typeof offering.builder === "string" && offering.builder.trim()
      ? offering.builder.trim()
      : "AMOS Builder";
  const category: ListingCategory =
    offering.category &&
    (offering.category === "micro-business" ||
      offering.category === "vertical-saas" ||
      offering.category === "operations" ||
      offering.category === "education")
      ? offering.category
      : "micro-business";
  const promoBadge =
    typeof offering.promo_badge === "string" && offering.promo_badge.trim()
      ? offering.promo_badge.trim()
      : null;

  return {
    slug,
    name,
    tagline: `Governed standalone AMOS app by ${builder} with live sandbox & MCP control plane.`,
    description: `${name} runs on AMOS Managed Platform governed rails with isolated sandbox preview, tenant-scoped storage, human approval gates, and canonical OperationReceipt v2 verification.`,
    category,
    status: "live",
    productShape: "standalone-app",
    builder,
    pricingLabel,
    billingModel: checkoutUrl
      ? "Standalone AMOS App + Stripe Connect"
      : "Standalone AMOS App",
    launchUrl: liveAppUrl,
    liveAppUrl,
    ...(checkoutUrl ? { checkoutUrl } : {}),
    ...(landingPageUrl ? { landingPageUrl } : {}),
    promoBadge,
    agentCardUrl: `${liveAppUrl}/.well-known/agent.json`,
    docsUrl:
      typeof offering.repo_url === "string" && offering.repo_url.trim()
        ? offering.repo_url.trim()
        : WHITEPAPER_URL,
    source: "amos-offerings-sync",
    capabilities: [
      "Live standalone web workspace with isolated public sandbox",
      "Authenticated MCP JSON-RPC 2.0 control plane (/api/mcp)",
      "Agent-readable /.well-known/agent.json & /llms.txt",
    ],
    governedRails: [
      "PostgreSQL FORCE RLS multi-tenant isolation",
      "Human approval gates & canonical OperationReceipt v2",
      "Stripe Connect direct payouts (95% creator / 5% platform)",
    ],
    implementation: {
      mode: "amos-module",
      modeLabel: "Standalone App · AMOS Ecosystem",
      timeToLive: "~5 minutes",
      audience: "AMOS operators, teams, and autonomous MCP agents",
      prerequisites: ["AMOS workspace account or live browser sandbox"],
      primaryActionLabel: checkoutUrl
        ? "Subscribe via Stripe"
        : "Open Live App",
      primaryActionUrl: checkoutUrl ?? liveAppUrl,
      methods: [
        {
          id: "live-workspace",
          label: "Try Live Sandbox or Subscribe",
          summary:
            "Open the live app directly in an isolated sandbox session or subscribe via Stripe Connect for dedicated workspace access.",
          steps: [
            `Open ${liveAppUrl} to test the interactive sandbox immediately.`,
            checkoutUrl
              ? `Subscribe via Stripe Connect (${checkoutUrl}) to activate your organization entitlement.`
              : "Connect your AMOS identity token for organization-isolated persistence.",
            `Connect your AI agent to ${liveAppUrl}/api/mcp for governed tool execution.`,
          ],
          actionLabel: "Open Live App",
          actionUrl: liveAppUrl,
        },
      ],
    },
  };
}

export function mergeAmosOfferings(
  baseCatalog: CommercialListing[],
  offerings: AmosOfferingRecord[],
): CommercialListing[] {
  if (!Array.isArray(offerings) || offerings.length === 0) {
    return baseCatalog;
  }

  const merged = baseCatalog.map((item) => ({ ...item }));
  const bySlug = new Map<string, number>();
  merged.forEach((item, idx) => {
    bySlug.set(item.slug, idx);
  });

  for (const offering of offerings) {
    if (!offering || typeof offering !== "object") {
      continue;
    }

    const existingIdx =
      (typeof offering.marketplace_slug === "string"
        ? bySlug.get(offering.marketplace_slug)
        : undefined) ??
      (typeof offering.app_slug === "string"
        ? bySlug.get(offering.app_slug)
        : undefined);

    if (existingIdx === undefined) {
      const created = amosOfferingToCommercialListing(offering);
      if (created && !bySlug.has(created.slug)) {
        bySlug.set(created.slug, merged.length);
        merged.push(created);
      }
      continue;
    }

    const existing = merged[existingIdx];
    const nextPricingLabel =
      typeof offering.pricing_label === "string" && offering.pricing_label.trim()
        ? offering.pricing_label.trim()
        : existing.pricingLabel;
    const nextCheckoutUrl =
      typeof offering.checkout_url === "string" && offering.checkout_url.trim()
        ? offering.checkout_url.trim()
        : existing.checkoutUrl;
    const nextLandingPageUrl =
      typeof offering.landing_page_url === "string" &&
      offering.landing_page_url.trim()
        ? offering.landing_page_url.trim()
        : existing.landingPageUrl;
    const nextLiveAppUrl =
      typeof offering.live_app_url === "string" && offering.live_app_url.trim()
        ? offering.live_app_url.trim().replace(/\/+$/, "")
        : existing.liveAppUrl;
    const nextPromoBadge =
      offering.promo_badge === undefined
        ? existing.promoBadge
        : typeof offering.promo_badge === "string" && offering.promo_badge.trim()
          ? offering.promo_badge.trim()
          : null;

    merged[existingIdx] = {
      ...existing,
      pricingLabel: nextPricingLabel,
      checkoutUrl: nextCheckoutUrl,
      promoBadge: nextPromoBadge,
      landingPageUrl: nextLandingPageUrl,
      liveAppUrl: nextLiveAppUrl,
      launchUrl: nextLiveAppUrl ?? existing.launchUrl,
      agentCardUrl: nextLiveAppUrl
        ? `${nextLiveAppUrl}/.well-known/agent.json`
        : existing.agentCardUrl,
      source: "amos-offerings-sync",
    };
  }

  return merged;
}

export function getCommercialCatalog(): CommercialListing[] {
  const raw = process.env.AMOS_MARKETPLACE_CATALOG_JSON;
  if (!raw || !raw.trim()) {
    return DEFAULT_CATALOG;
  }
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return DEFAULT_CATALOG;
    const valid = parsed.filter(
      (item): item is CommercialListing =>
        Boolean(
          item &&
            typeof item.slug === "string" &&
            typeof item.name === "string" &&
            typeof item.tagline === "string" &&
            typeof item.category === "string" &&
            item.implementation &&
            Array.isArray(item.implementation.methods) &&
            item.implementation.methods.length > 0,
        ),
    );
    return valid.length > 0 ? valid : DEFAULT_CATALOG;
  } catch {
    return DEFAULT_CATALOG;
  }
}

async function fetchNuvolaFeed(): Promise<{
  install_url?: string;
  listings?: NuvolaCatalogItem[];
} | null> {
  if (process.env.AMOS_DISABLE_NUVOLA_SYNC === "1") {
    return null;
  }
  const feedUrl = process.env.NUVOLA_CATALOG_URL || DEFAULT_NUVOLA_FEED_URL;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);
  try {
    const res = await fetch(feedUrl, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      install_url?: string;
      listings?: NuvolaCatalogItem[];
    };
    if (!Array.isArray(data?.listings)) return null;
    return data;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchAmosOfferingsFeed(): Promise<AmosOfferingRecord[] | null> {
  if (process.env.AMOS_DISABLE_OFFERINGS_SYNC === "1") {
    return null;
  }
  const feedUrl = process.env.AMOS_OFFERINGS_URL || DEFAULT_AMOS_OFFERINGS_URL;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);
  try {
    const res = await fetch(feedUrl, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as
      | AmosOfferingRecord[]
      | { offerings?: AmosOfferingRecord[] };
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.offerings)) return data.offerings;
    return null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function getSyncedCommercialCatalog(): Promise<CommercialListing[]> {
  const base = getCommercialCatalog();
  const [nuvolaData, amosOfferings] = await Promise.all([
    fetchNuvolaFeed(),
    fetchAmosOfferingsFeed(),
  ]);

  let merged = base;
  if (nuvolaData?.listings) {
    merged = mergeNuvolaCatalog(
      merged,
      nuvolaData.listings,
      nuvolaData.install_url,
    );
  }
  if (amosOfferings) {
    merged = mergeAmosOfferings(merged, amosOfferings);
  }
  return merged;
}

export function getListingBySlug(
  slug: string,
  items?: CommercialListing[],
): CommercialListing | undefined {
  const list = items ?? getCommercialCatalog();
  return list.find((item) => item.slug === slug);
}

export function filterCatalog(
  params?: {
    category?: string;
    query?: string;
  },
  items?: CommercialListing[],
): CommercialListing[] {
  let result = items ?? getCommercialCatalog();
  const cat = params?.category?.trim().toLowerCase();
  if (cat && cat !== "all") {
    result = result.filter((item) => item.category === cat);
  }
  const q = params?.query?.trim().toLowerCase();
  if (q) {
    result = result.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.builder.toLowerCase().includes(q),
    );
  }
  return result;
}
