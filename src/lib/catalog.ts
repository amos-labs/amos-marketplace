export type ListingCategory =
  | "micro-business"
  | "vertical-saas"
  | "operations"
  | "education";

export type ListingStatus = "live" | "beta" | "template";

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
}

export const CATEGORY_LABELS: Record<ListingCategory, string> = {
  "micro-business": "Micro-Businesses",
  "vertical-saas": "Vertical SaaS",
  operations: "Operations & CRM",
  education: "Education & Add-ons",
};

const DEFAULT_CATALOG: CommercialListing[] = [
  {
    slug: "study-assistant",
    name: "Study Assistant (syllabus.)",
    tagline: "Adaptive study plans, knowledge maps, and guided drills for Nuvola Academy members.",
    description:
      "Built as a standalone Next.js micro-business hosted on AMOS and wired into the Nuvola Add-ons marketplace via signed HS256 SSO handoff and MCP Assistant tools. Academies can enable it site-wide or members can subscribe individually with automated 80/20 creator payouts.",
    category: "education",
    status: "live",
    builder: "Lydia Barkley",
    pricingLabel: "$9/mo member · $49/mo academy",
    billingModel: "Stripe Checkout + Creator Payout Ledger",
    launchUrl: "https://classen.nuvolaacademy.com/addons",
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
  },
  {
    slug: "ceu-gap-report",
    name: "CEU Gap Report",
    tagline: "Instant continuing-education gap analysis and mandated-course matching for academies.",
    description:
      "First-party Nuvola Add-on exercising the full plain-English consent, signed call-token, scope enforcement, and invocation audit pipeline against real academy compliance and TCOLE cycle data.",
    category: "education",
    status: "live",
    builder: "Nuvola Networks",
    pricingLabel: "Free",
    billingModel: "Included for Nuvola Academies",
    launchUrl: "https://classen.nuvolaacademy.com/addons",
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
  },
  {
    slug: "amos-crm-marketing",
    name: "AMOS CRM & Marketing Funnel",
    tagline: "Standalone governed CRM, lead capture, email campaigns, and attribution micro-app.",
    description:
      "Operates on top of AMOS Managed Platform collections, Stripe Connect conversions, and native SES sending domains — decoupled from core platform infrastructure so any operator or agency can deploy and monetize their own CRM/funnel stack.",
    category: "operations",
    status: "beta",
    builder: "AMOS Labs",
    pricingLabel: "Included with AMOS · Commercial license",
    billingModel: "AMOS Managed Platform + Stripe Connect",
    launchUrl: "https://app.amoslabs.com",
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
  },
  {
    slug: "roofline",
    name: "Roofline — Roofing Operations",
    tagline: "Field estimating, quote generation, and job operations tailored for roofing contractors.",
    description:
      "Production vertical SaaS running on AMOS Managed Platform for commercial and residential roofing teams. Demonstrates how a single vertical business solution runs isolated on AMOS cloud infrastructure and can be licensed to peer contractors.",
    category: "vertical-saas",
    status: "live",
    builder: "AMOS Labs",
    pricingLabel: "Commercial deployment",
    billingModel: "Hosted AMOS Vertical App",
    launchUrl: "https://app.amoslabs.com",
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
  },
  {
    slug: "smilewise",
    name: "SmileWise — Dental Practice OS",
    tagline: "Practice management, patient communications, and operational intelligence for dental groups.",
    description:
      "Vertical operating system built for dental groups on AMOS infrastructure with strict tenant isolation, governed AI workflows, and compliant operational tooling.",
    category: "vertical-saas",
    status: "live",
    builder: "Nuvola Networks",
    pricingLabel: "Enterprise / Practice plan",
    billingModel: "Hosted AMOS Vertical App",
    launchUrl: "https://app.amoslabs.com",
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
  },
  {
    slug: "law-firm-matter-kit",
    name: "Law Firm Intake & Matter Kit",
    tagline: "Client intake, matter tracking, document workspace, and billing template for legal teams.",
    description:
      "Turnkey AMOS micro-business and vertical template for law firms building internal AI tooling — and packaging proven legal workflows to license to other firms on the same governed Stripe Connect rails.",
    category: "micro-business",
    status: "template",
    builder: "AMOS Labs",
    pricingLabel: "Custom / Stripe Connect take-rate",
    billingModel: "Deployable AMOS Template",
    launchUrl: "https://app.amoslabs.com",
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
            typeof item.category === "string",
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
