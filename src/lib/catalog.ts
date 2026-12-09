export type ListingCategory =
  | "micro-business"
  | "vertical-saas"
  | "operations"
  | "education";

export type ListingStatus = "live" | "beta" | "template";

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
  name: string;
  tagline: string;
  description: string;
  category: ListingCategory;
  status: ListingStatus;
  builder: string;
  pricingLabel: string;
  billingModel: string;
  launchUrl?: string;
  checkoutUrl?: string;
  docsUrl?: string;
  capabilities: string[];
  governedRails: string[];
  implementation: ImplementationGuide;
}

export const CATEGORY_LABELS: Record<ListingCategory, string> = {
  "micro-business": "Micro-Businesses",
  "vertical-saas": "Vertical SaaS",
  operations: "Operations & CRM",
  education: "Education & Add-ons",
};

const WHITEPAPER_URL =
  "https://github.com/amos-labs/.github/blob/main/WHITEPAPER.md";

const DEFAULT_CATALOG: CommercialListing[] = [
  {
    slug: "study-assistant",
    name: "Study Assistant (syllabus.)",
    tagline:
      "Adaptive study plans, knowledge maps, and guided drills for Nuvola Academy members.",
    description:
      "Built as a standalone Next.js micro-business hosted on AMOS and wired into the Nuvola Add-ons marketplace via signed HS256 SSO handoff and MCP Assistant tools. Academies can enable it site-wide or members can subscribe individually with automated 80/20 creator payouts.",
    category: "education",
    status: "live",
    builder: "Lydia Barkley",
    pricingLabel: "$9/mo member · $49/mo academy",
    billingModel: "Stripe Checkout + Creator Payout Ledger",
    launchUrl: "https://classen.nuvolaacademy.com/addons",
    docsUrl: WHITEPAPER_URL,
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
      modeLabel: "Nuvola Add-on · 1-Click SSO",
      timeToLive: "~2 minutes",
      audience: "Nuvola Academy members & training coordinators",
      prerequisites: [
        "Active Classen-Buck or Nuvola Academy login",
        "Member subscription ($9/mo) or Academy-wide license ($49/mo)",
      ],
      primaryActionLabel: "Open Nuvola Add-ons",
      primaryActionUrl: "https://classen.nuvolaacademy.com/addons",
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
          actionUrl: "https://classen.nuvolaacademy.com/addons",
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
    name: "CEU Gap Report",
    tagline:
      "Instant continuing-education gap analysis and mandated-course matching for academies.",
    description:
      "First-party Nuvola Add-on exercising the full plain-English consent, signed call-token, scope enforcement, and invocation audit pipeline against real academy compliance and TCOLE cycle data.",
    category: "education",
    status: "live",
    builder: "Nuvola Networks",
    pricingLabel: "Free",
    billingModel: "Included for Nuvola Academies",
    launchUrl: "https://classen.nuvolaacademy.com/addons",
    docsUrl: WHITEPAPER_URL,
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
      primaryActionUrl: "https://classen.nuvolaacademy.com/addons",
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
          actionUrl: "https://classen.nuvolaacademy.com/addons",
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
          actionUrl: "https://classen.nuvolaacademy.com/addons",
        },
      ],
    },
  },
  {
    slug: "amos-crm-marketing",
    name: "AMOS CRM & Marketing Funnel",
    tagline:
      "Standalone governed CRM, lead capture, email campaigns, and attribution micro-app.",
    description:
      "Operates on top of AMOS Managed Platform collections, Stripe Connect conversions, and native SES sending domains — decoupled from core platform infrastructure so any operator or agency can deploy and monetize their own CRM/funnel stack.",
    category: "operations",
    status: "beta",
    builder: "AMOS Labs",
    pricingLabel: "Included with AMOS · Commercial license",
    billingModel: "AMOS Managed Platform + Stripe Connect",
    launchUrl: "https://app.amoslabs.com/register",
    docsUrl: WHITEPAPER_URL,
    capabilities: [
      "Multi-tenant collections, lead pipelines & deal tracking",
      "First-party visitor attribution & Stripe conversion tracking",
      "Governed SES email campaigns & custom sending domains",
    ],
    governedRails: [
      "PostgreSQL FORCE RLS per business tenant",
      "Human approval gate on outward sends & publishes",
      "Proof-carrying OperationReceipts on writes",
    ],
    implementation: {
      mode: "amos-module",
      modeLabel: "AMOS Workspace Module · MCP / CLI",
      timeToLive: "~5 minutes",
      audience: "Operators, agencies, and micro-business owners on AMOS",
      prerequisites: [
        "AMOS account (free to start at app.amoslabs.com)",
        "AMOS Desktop, Claude, Codex, or Omarchy CLI connected to AMOS MCP",
      ],
      primaryActionLabel: "Create AMOS Workspace",
      primaryActionUrl: "https://app.amoslabs.com/register",
      methods: [
        {
          id: "ai-mcp",
          label: "Install via AI (MCP Prompt)",
          summary:
            "Paste one prompt into AMOS Desktop, Claude, or Codex connected to AMOS MCP to stand up your CRM collections, landing page, and email funnel.",
          steps: [
            "Connect your AI client (AMOS Desktop, Claude, or Codex) to https://platform.custom.amoslabs.com/mcp.",
            "Paste the prompt below to create your isolated tenant, lead/deal collections, landing site, and approval-gated outreach cadence.",
            "Approve outbound sends and custom domain DNS records from your AMOS inbox.",
          ],
          snippetTitle: "Copy-paste setup prompt for your AMOS-connected AI",
          snippet: `Set up the AMOS CRM & Marketing Funnel in my active AMOS workspace:
1. Create collections for leads (name, email, source, stage, next_followup_at) and deals (lead_id, value_cents, status).
2. Publish a lead-capture landing page at /s/growth-funnel wired into the leads collection.
3. Configure a weekly standing mission that drafts follow-ups for quiet leads and routes them to my approval queue before sending.`,
          actionLabel: "Sign In to AMOS Cloud",
          actionUrl: "https://app.amoslabs.com/login",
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
    name: "Law Firm Intake & Matter Kit",
    tagline:
      "Client intake, matter tracking, document workspace, and billing template for legal teams.",
    description:
      "Turnkey AMOS micro-business and vertical template for law firms building internal AI tooling — and packaging proven legal workflows to license to other firms on the same governed Stripe Connect rails.",
    category: "micro-business",
    status: "template",
    builder: "AMOS Labs",
    pricingLabel: "Custom / Stripe Connect take-rate",
    billingModel: "Deployable AMOS Template",
    launchUrl: "https://app.amoslabs.com/register",
    docsUrl: WHITEPAPER_URL,
    capabilities: [
      "RLS-isolated matter collections & client intake forms",
      "Custom domain + static marketing site & Stripe payment links",
      "Omarchy workstation + iPhone companion approval inbox",
    ],
    governedRails: [
      "Strict per-firm PostgreSQL FORCE RLS",
      "Mandatory human approval on client communications",
      "Plumbline proof receipts on every governed mutation",
    ],
    implementation: {
      mode: "amos-template",
      modeLabel: "Deployable Template · Clone & Resell",
      timeToLive: "~10 minutes",
      audience: "Solo/small law firms & legal-tech operators",
      prerequisites: [
        "AMOS workspace account",
        "Stripe Connect Express onboarding (only required if billing retainers or reselling to peer firms)",
      ],
      primaryActionLabel: "Deploy on AMOS",
      primaryActionUrl: "https://app.amoslabs.com/register",
      methods: [
        {
          id: "firm-prompt",
          label: "Deploy for Your Firm (MCP Prompt)",
          summary:
            "Provision an isolated legal tenant with intake triage, conflict-check checklists, and approval-gated client follow-up.",
          steps: [
            "Create a dedicated tenant for your law firm so client matters stay isolated under PostgreSQL FORCE RLS.",
            "Run the setup prompt below in AMOS Desktop, Claude, or Codex.",
            "Review every client email or engagement-letter follow-up in your approval inbox before anything sends.",
          ],
          snippetTitle: "Copy-paste Law Firm Kit bootstrap prompt",
          snippet: `Deploy the Law Firm Intake & Matter Kit in a dedicated AMOS tenant:
1. Create RLS-isolated collections: intakes (prospect_name, practice_area, conflict_status, urgency, notes) and matters (client_name, matter_type, retainer_paid, next_deadline).
2. Publish a branded client intake page at /s/firm-intake with a Stripe retainer payment link.
3. Add a daily mission that prepares a conflict-check checklist for new intakes and drafts engagement follow-ups for partner approval.`,
          actionLabel: "Start Free AMOS Account",
          actionUrl: "https://app.amoslabs.com/register",
        },
        {
          id: "resell",
          label: "Package & Resell to Peer Firms",
          summary:
            "Turn your internal legal workflow into a recurring micro-business billed via Stripe Connect.",
          steps: [
            "Complete Stripe Connect Express onboarding inside your AMOS operator tenant.",
            "Clone your proven schema + landing page into a fresh isolated tenant per customer firm via /company create.",
            "Publish your branded vertical offering on AMOS Marketplace and track MRR across all firms in /company portfolio.",
          ],
          snippetTitle: "Clone per-firm tenant via AMOS CLI",
          snippet: `/company create "Partner Firm Tenant" partner-firm-law
/company portfolio`,
          actionLabel: "Request Marketplace Listing",
          actionUrl:
            "mailto:rick@amoslabs.com?subject=Law%20Firm%20Vertical%20on%20AMOS",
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
      "Production vertical SaaS running on AMOS Managed Platform for commercial and residential roofing teams. Demonstrates how a single vertical business solution runs isolated on AMOS cloud infrastructure and can be licensed to peer contractors.",
    category: "vertical-saas",
    status: "live",
    builder: "AMOS Labs",
    pricingLabel: "Commercial deployment",
    billingModel: "Hosted AMOS Vertical App",
    launchUrl: "https://amoslabs.com/developers",
    docsUrl: WHITEPAPER_URL,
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
            "Roofline provisions as an isolated, white-labeled tenant with your own domain, supplier catalog, and quote pipeline.",
          steps: [
            "Request a dedicated Roofline deployment (we provision your isolated tenant and custom domain).",
            "Upload your supplier price sheet and connect QuickBooks/Stripe.",
            "Run estimates, proposals, and overdue-invoice follow-ups with owner approval on every customer send.",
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
            "Add an amos.yaml manifest to your vertical app repo.",
            "Deploy directly from your AI client using AMOS MCP deploy tools.",
            "Provision isolated multi-tenant workspaces and bill wholesale/retail over Stripe Connect.",
          ],
          snippetTitle: "Minimal amos.yaml vertical deploy manifest",
          snippet: `name: my-trade-os
port: 3000
healthcheck: /api/health
env:
  NODE_ENV: production`,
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
    builder: "Nuvola Networks",
    pricingLabel: "Enterprise / Practice plan",
    billingModel: "Hosted AMOS Vertical App",
    launchUrl: "https://amoslabs.com/developers",
    docsUrl: WHITEPAPER_URL,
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

export function getListingBySlug(slug: string): CommercialListing | undefined {
  return getCommercialCatalog().find((item) => item.slug === slug);
}

export function filterCatalog(params?: {
  category?: string;
  query?: string;
}): CommercialListing[] {
  let items = getCommercialCatalog();
  const cat = params?.category?.trim().toLowerCase();
  if (cat && cat !== "all") {
    items = items.filter((item) => item.category === cat);
  }
  const q = params?.query?.trim().toLowerCase();
  if (q) {
    items = items.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.builder.toLowerCase().includes(q),
    );
  }
  return items;
}
