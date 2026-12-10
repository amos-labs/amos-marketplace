export type PublishCategory =
  | "micro-business"
  | "vertical-saas"
  | "operations"
  | "education";

export type CheckStatus = "pass" | "warn" | "fail";

export interface PublishRequestInput {
  name: string;
  slug: string;
  app_url: string;
  checkout_url?: string;
  landing_page_url?: string;
  pricing_label: string;
  builder: string;
  repo_url?: string;
  category?: PublishCategory;
}

export interface ValidatedPublishInput {
  name: string;
  slug: string;
  app_url: string;
  checkout_url?: string;
  landing_page_url?: string;
  pricing_label: string;
  builder: string;
  repo_url?: string;
  category: PublishCategory;
}

export interface ReadinessCheck {
  id: "health" | "agent_card" | "llms_txt" | "checkout_url";
  label: string;
  status: CheckStatus;
  url?: string;
  httpStatus?: number | null;
  summary: string;
  details?: Record<string, unknown>;
}

export interface OfferingEntry {
  app_slug: string;
  marketplace_slug: string;
  site_slug: string;
  name: string;
  pricing_label: string;
  primary_amount_cents: number | null;
  currency: string;
  interval: string;
  checkout_url: string | null;
  allow_promotion_codes: boolean;
  promo_badge: string | null;
  landing_page_url: string | null;
  live_app_url: string;
  builder: string;
  repo_url: string | null;
  category: PublishCategory;
  verified_at: string;
}

export interface CatalogSnippet {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: PublishCategory;
  status: "live";
  productShape: "standalone-app";
  builder: string;
  pricingLabel: string;
  billingModel: string;
  launchUrl: string;
  liveAppUrl: string;
  checkoutUrl?: string;
  landingPageUrl?: string;
  agentCardUrl: string;
  docsUrl?: string;
  source: "amos-offerings-sync";
  capabilities: string[];
  governedRails: string[];
}

export interface PrInstructions {
  target_repo: string;
  target_file: string;
  target_url: string;
  marketplace_repo: string;
  steps: string[];
  gh_cli_command: string;
}

export interface PublishVerificationResult {
  ok: true;
  ready_for_listing: boolean;
  warnings_count: number;
  failures_count: number;
  verified_at: string;
  checks: ReadinessCheck[];
  offering_entry: OfferingEntry;
  catalog_snippet: CatalogSnippet;
  pr_instructions: PrInstructions;
}

export const PUBLISH_CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Cache-Control": "no-store",
};

const VALID_CATEGORIES = new Set<PublishCategory>([
  "micro-business",
  "vertical-saas",
  "operations",
  "education",
]);

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const STRIPE_PAYMENT_LINK_REGEX =
  /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9_-]{4,}(?:\/.*)?$/;

const BLOCKED_HOST_SUFFIXES = [
  ".localhost",
  ".internal",
  ".local",
  ".localdomain",
  ".home.arpa",
  ".corp",
  ".lan",
];

const FETCH_TIMEOUT_MS = 6000;
const MAX_REDIRECT_HOPS = 2;

export const DEFAULT_PUBLISH_RATE_LIMIT_WINDOW_MS = 60_000;
export const DEFAULT_PUBLISH_RATE_LIMIT_MAX_REQUESTS = 15;
export const DEFAULT_PUBLISH_RATE_LIMIT_MAX_BUCKETS = 1_000;

export interface PublishRateLimitOptions {
  windowMs?: number;
  maxRequests?: number;
  maxBuckets?: number;
  nowMs?: number;
}

export interface PublishRateLimitDecision {
  allowed: boolean;
  clientIp: string;
  limit: number;
  remaining: number;
  resetAtMs: number;
  retryAfterSeconds: number;
}

interface RateLimitBucket {
  timestamps: number[];
  expiresAtMs: number;
}

const publishRateLimitBuckets = new Map<string, RateLimitBucket>();

export function resetPublishRateLimiter(): void {
  publishRateLimitBuckets.clear();
}

export function getPublishRateLimiterBucketCount(): number {
  return publishRateLimitBuckets.size;
}

export function extractClientIp(request: Request): string {
  const xff = request.headers.get("x-forwarded-for");
  if (xff && xff.trim().length > 0) {
    const first = xff.split(",")[0]?.trim();
    if (first && first.length <= 128) {
      return first;
    }
  }
  const realIp =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-real-ip");
  if (realIp && realIp.trim().length > 0 && realIp.trim().length <= 128) {
    return realIp.trim();
  }
  return "anonymous";
}

export function checkPublishRateLimit(
  clientIp: string,
  options?: PublishRateLimitOptions,
): PublishRateLimitDecision {
  const now = options?.nowMs ?? Date.now();
  const windowMs = Math.max(
    1_000,
    options?.windowMs ?? DEFAULT_PUBLISH_RATE_LIMIT_WINDOW_MS,
  );
  const maxRequests = Math.max(
    1,
    options?.maxRequests ?? DEFAULT_PUBLISH_RATE_LIMIT_MAX_REQUESTS,
  );
  const maxBuckets = Math.max(
    1,
    options?.maxBuckets ?? DEFAULT_PUBLISH_RATE_LIMIT_MAX_BUCKETS,
  );

  // Prune expired buckets first so stale IPs don't occupy capacity.
  for (const [key, bucket] of publishRateLimitBuckets.entries()) {
    if (now >= bucket.expiresAtMs) {
      publishRateLimitBuckets.delete(key);
    }
  }

  const key = (clientIp || "anonymous").trim().slice(0, 128) || "anonymous";
  const existing = publishRateLimitBuckets.get(key);
  const windowStart = now - windowMs;
  const recent = existing
    ? existing.timestamps.filter((ts) => ts > windowStart)
    : [];

  if (recent.length >= maxRequests) {
    // Refresh LRU order without recording a new hit.
    const oldestInWindow = recent[0] ?? now;
    const resetAtMs = oldestInWindow + windowMs;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((resetAtMs - now) / 1000),
    );
    publishRateLimitBuckets.delete(key);
    publishRateLimitBuckets.set(key, {
      timestamps: recent,
      expiresAtMs: resetAtMs,
    });
    return {
      allowed: false,
      clientIp: key,
      limit: maxRequests,
      remaining: 0,
      resetAtMs,
      retryAfterSeconds,
    };
  }

  // Enforce bounded LRU capacity before inserting a brand-new IP key.
  if (!publishRateLimitBuckets.has(key)) {
    while (publishRateLimitBuckets.size >= maxBuckets) {
      const oldestKey = publishRateLimitBuckets.keys().next().value;
      if (oldestKey === undefined) break;
      publishRateLimitBuckets.delete(oldestKey);
    }
  } else {
    publishRateLimitBuckets.delete(key);
  }

  recent.push(now);
  const resetAtMs = (recent[0] ?? now) + windowMs;
  publishRateLimitBuckets.set(key, {
    timestamps: recent,
    expiresAtMs: now + windowMs,
  });

  return {
    allowed: true,
    clientIp: key,
    limit: maxRequests,
    remaining: Math.max(0, maxRequests - recent.length),
    resetAtMs,
    retryAfterSeconds: 0,
  };
}

function isPrivateOrReservedIpv4(ip: string): boolean {
  const parts = ip.split(".");
  if (parts.length !== 4) return false;
  const nums = parts.map((p) => {
    if (!/^\d{1,3}$/.test(p)) return NaN;
    return Number(p);
  });
  if (nums.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
    return true;
  }

  const [a, b] = nums;
  // 0.0.0.0/8 (this network)
  if (a === 0) return true;
  // 10.0.0.0/8 (RFC 1918)
  if (a === 10) return true;
  // 100.64.0.0/10 (RFC 6598 CGNAT)
  if (a === 100 && b >= 64 && b <= 127) return true;
  // 127.0.0.0/8 (loopback)
  if (a === 127) return true;
  // 169.254.0.0/16 (link-local & AWS IMDS 169.254.169.254)
  if (a === 169 && b === 254) return true;
  // 172.16.0.0/12 (RFC 1918)
  if (a === 172 && b >= 16 && b <= 31) return true;
  // 192.0.0.0/24 & 192.0.2.0/24
  if (a === 192 && b === 0) return true;
  // 192.168.0.0/16 (RFC 1918)
  if (a === 192 && b === 168) return true;
  // 198.18.0.0/15 (benchmarking)
  if (a === 198 && (b === 18 || b === 19)) return true;
  // 224.0.0.0/4 multicast & 240.0.0.0/4 reserved / broadcast
  if (a >= 224) return true;

  return false;
}

function isBlockedIpv6(rawHost: string): boolean {
  const host = rawHost.replace(/^\[/, "").replace(/\]$/, "").toLowerCase();
  if (!host.includes(":")) return false;

  // Loopback ::1 or unspecified ::
  if (host === "::1" || host === "::" || host === "0:0:0:0:0:0:0:1" || host === "0:0:0:0:0:0:0:0") {
    return true;
  }

  // IPv4-mapped IPv6 addresses (e.g. ::ffff:127.0.0.1 or ::ffff:7f00:1)
  if (host.startsWith("::ffff:")) {
    const mapped = host.slice("::ffff:".length);
    if (mapped.includes(".")) {
      return isPrivateOrReservedIpv4(mapped);
    }
    // Hex-encoded IPv4 in ::ffff:xxxx:yyyy (what WHATWG URL produces)
    const hexParts = mapped.split(":");
    if (hexParts.length === 2) {
      const hi = Number.parseInt(hexParts[0], 16);
      const lo = Number.parseInt(hexParts[1], 16);
      if (!Number.isNaN(hi) && !Number.isNaN(lo)) {
        const ipv4 = `${(hi >> 8) & 0xff}.${hi & 0xff}.${(lo >> 8) & 0xff}.${lo & 0xff}`;
        return isPrivateOrReservedIpv4(ipv4);
      }
    }
    return true;
  }

  // Unique Local Addresses (fc00::/7)
  if (host.startsWith("fc") || host.startsWith("fd")) {
    return true;
  }

  // Link-Local (fe80::/10)
  if (/^fe[89ab]/i.test(host)) {
    return true;
  }

  // Reject any literal IPv6 for public marketplace URLs to eliminate host-header/SSRF ambiguity
  return true;
}

export function validatePublicHttpsUrl(
  rawValue: unknown,
  fieldName: string,
): { ok: true; url: string } | { ok: false; error: string } {
  if (typeof rawValue !== "string" || !rawValue.trim()) {
    return { ok: false, error: `${fieldName} must be a valid HTTPS URL` };
  }

  const trimmed = rawValue.trim();
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { ok: false, error: `${fieldName} is not a valid URL` };
  }

  if (parsed.protocol !== "https:") {
    return {
      ok: false,
      error: `${fieldName} must use https:// (got ${parsed.protocol})`,
    };
  }

  if (parsed.username || parsed.password) {
    return {
      ok: false,
      error: `${fieldName} must not contain embedded credentials`,
    };
  }

  const hostname = parsed.hostname.toLowerCase().replace(/\.+$/, "");
  if (!hostname) {
    return { ok: false, error: `${fieldName} is missing a hostname` };
  }

  if (hostname === "localhost" || hostname === "ip6-localhost") {
    return {
      ok: false,
      error: `${fieldName} cannot target localhost`,
    };
  }

  for (const suffix of BLOCKED_HOST_SUFFIXES) {
    if (hostname.endsWith(suffix)) {
      return {
        ok: false,
        error: `${fieldName} cannot target internal/local host (${hostname})`,
      };
    }
  }

  if (isBlockedIpv6(hostname)) {
    return {
      ok: false,
      error: `${fieldName} cannot target IPv6 loopback or private addresses`,
    };
  }

  if (/^\d+\.\d+\.\d+\.\d+$/.test(hostname)) {
    if (isPrivateOrReservedIpv4(hostname)) {
      return {
        ok: false,
        error: `${fieldName} cannot target private, loopback, or link-local IP addresses (${hostname})`,
      };
    }
  }

  if (!hostname.includes(".")) {
    return {
      ok: false,
      error: `${fieldName} must use a public fully qualified domain name`,
    };
  }

  // Canonicalize: strip trailing slashes on origin-only URLs while preserving path if present
  const normalized = parsed.toString().replace(/\/+$/, "");
  return { ok: true, url: normalized };
}

export function validatePublishInput(
  rawBody: unknown,
):
  | { ok: true; data: ValidatedPublishInput }
  | { ok: false; error: string; field_errors: Record<string, string> } {
  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return {
      ok: false,
      error: "Request body must be a JSON object",
      field_errors: {},
    };
  }

  const body = rawBody as Record<string, unknown>;
  const fieldErrors: Record<string, string> = {};

  const name = typeof body.name === "string" ? body.name.trim() : "";
  if (name.length < 2 || name.length > 120) {
    fieldErrors.name = "name is required (2–120 characters)";
  }

  const slug =
    typeof body.slug === "string" ? body.slug.trim().toLowerCase() : "";
  if (slug.length < 2 || slug.length > 64 || !SLUG_REGEX.test(slug)) {
    fieldErrors.slug =
      "slug must be 2–64 lowercase kebab-case characters (e.g. my-amos-app)";
  }

  const appUrlCheck = validatePublicHttpsUrl(body.app_url, "app_url");
  if (!appUrlCheck.ok) {
    fieldErrors.app_url = appUrlCheck.error;
  }

  const pricingLabel =
    typeof body.pricing_label === "string" ? body.pricing_label.trim() : "";
  if (pricingLabel.length < 1 || pricingLabel.length > 120) {
    fieldErrors.pricing_label = "pricing_label is required (e.g. $49/mo starter)";
  }

  const builder = typeof body.builder === "string" ? body.builder.trim() : "";
  if (builder.length < 2 || builder.length > 100) {
    fieldErrors.builder = "builder is required (2–100 characters)";
  }

  let checkoutUrl: string | undefined;
  if (
    body.checkout_url !== undefined &&
    body.checkout_url !== null &&
    String(body.checkout_url).trim() !== ""
  ) {
    const check = validatePublicHttpsUrl(body.checkout_url, "checkout_url");
    if (!check.ok) {
      fieldErrors.checkout_url = check.error;
    } else {
      checkoutUrl = check.url;
    }
  }

  let landingPageUrl: string | undefined;
  if (
    body.landing_page_url !== undefined &&
    body.landing_page_url !== null &&
    String(body.landing_page_url).trim() !== ""
  ) {
    const check = validatePublicHttpsUrl(
      body.landing_page_url,
      "landing_page_url",
    );
    if (!check.ok) {
      fieldErrors.landing_page_url = check.error;
    } else {
      landingPageUrl = check.url;
    }
  }

  let repoUrl: string | undefined;
  if (
    body.repo_url !== undefined &&
    body.repo_url !== null &&
    String(body.repo_url).trim() !== ""
  ) {
    const check = validatePublicHttpsUrl(body.repo_url, "repo_url");
    if (!check.ok) {
      fieldErrors.repo_url = check.error;
    } else {
      repoUrl = check.url;
    }
  }

  let category: PublishCategory = "micro-business";
  if (
    body.category !== undefined &&
    body.category !== null &&
    String(body.category).trim() !== ""
  ) {
    const cat = String(body.category).trim().toLowerCase() as PublishCategory;
    if (!VALID_CATEGORIES.has(cat)) {
      fieldErrors.category = `category must be one of: ${Array.from(VALID_CATEGORIES).join(", ")}`;
    } else {
      category = cat;
    }
  }

  if (Object.keys(fieldErrors).length > 0 || !appUrlCheck.ok) {
    const firstError = Object.values(fieldErrors)[0] ?? "Validation failed";
    return {
      ok: false,
      error: firstError,
      field_errors: fieldErrors,
    };
  }

  return {
    ok: true,
    data: {
      name,
      slug,
      app_url: appUrlCheck.url,
      checkout_url: checkoutUrl,
      landing_page_url: landingPageUrl,
      pricing_label: pricingLabel,
      builder,
      repo_url: repoUrl,
      category,
    },
  };
}

async function safePublicFetch(
  targetUrl: string,
  accept: string,
  fetchFn: typeof fetch,
): Promise<Response> {
  let currentUrl = targetUrl;

  for (let hop = 0; hop <= MAX_REDIRECT_HOPS; hop++) {
    const urlCheck = validatePublicHttpsUrl(currentUrl, "target_url");
    if (!urlCheck.ok) {
      throw new Error(`Blocked unsafe redirect/target: ${urlCheck.error}`);
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    try {
      const response = await fetchFn(currentUrl, {
        method: "GET",
        headers: {
          Accept: accept,
          "User-Agent": "AMOS-Marketplace-Publisher/1.0",
        },
        redirect: "manual",
        signal: controller.signal,
      });

      if (
        response.status >= 300 &&
        response.status < 400 &&
        response.headers.get("location")
      ) {
        if (hop === MAX_REDIRECT_HOPS) {
          throw new Error("Too many redirects while verifying endpoint");
        }
        const nextUrl = new URL(
          response.headers.get("location") as string,
          currentUrl,
        ).toString();
        currentUrl = nextUrl;
        continue;
      }

      return response;
    } finally {
      clearTimeout(timer);
    }
  }

  throw new Error("Redirect resolution failed");
}

function parsePrimaryAmountCents(pricingLabel: string): number | null {
  if (/^\s*free\b/i.test(pricingLabel)) return 0;
  const match = pricingLabel.match(/\$\s*(\d+(?:,\d{3})*(?:\.\d{1,2})?)/);
  if (!match) return null;
  const dollars = Number.parseFloat(match[1].replace(/,/g, ""));
  if (Number.isNaN(dollars)) return null;
  return Math.round(dollars * 100);
}

interface ParsedAgentCard {
  name?: string;
  description?: string;
  mcpEndpoint: string | null;
  receiptSchema: string | null;
  mcpTools: string[];
  capabilities: string[];
}

async function checkHealth(
  appUrl: string,
  fetchFn: typeof fetch,
): Promise<ReadinessCheck> {
  const url = `${appUrl}/api/health`;
  try {
    const res = await safePublicFetch(url, "application/json", fetchFn);
    if (res.status !== 200) {
      return {
        id: "health",
        label: "Health Endpoint (/api/health)",
        status: "fail",
        url,
        httpStatus: res.status,
        summary: `Expected HTTP 200 from /api/health, got HTTP ${res.status}`,
      };
    }

    let data: Record<string, unknown> | null = null;
    try {
      const parsed = await res.json();
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        data = parsed as Record<string, unknown>;
      }
    } catch {
      return {
        id: "health",
        label: "Health Endpoint (/api/health)",
        status: "fail",
        url,
        httpStatus: res.status,
        summary: "HTTP 200 returned, but response body is not valid JSON",
      };
    }

    if (!data) {
      return {
        id: "health",
        label: "Health Endpoint (/api/health)",
        status: "fail",
        url,
        httpStatus: res.status,
        summary: "HTTP 200 returned, but /api/health payload must be a JSON object",
      };
    }

    if (data.ok === false) {
      return {
        id: "health",
        label: "Health Endpoint (/api/health)",
        status: "fail",
        url,
        httpStatus: res.status,
        summary: "/api/health reported ok: false",
        details: { ok: false },
      };
    }

    const storageObj =
      data.storage && typeof data.storage === "object"
        ? (data.storage as Record<string, unknown>)
        : null;
    const rawStorageMode =
      data.storageMode ?? data.storage_mode ?? storageObj?.mode ?? null;
    const storageMode =
      typeof rawStorageMode === "string" && rawStorageMode.trim()
        ? rawStorageMode.trim()
        : null;

    const details = {
      ok: data.ok ?? true,
      service: typeof data.service === "string" ? data.service : null,
      version: typeof data.version === "string" ? data.version : null,
      storageMode,
    };

    if (
      storageMode &&
      (storageMode.toLowerCase() === "postgres" ||
        storageMode.toLowerCase() === "postgresql")
    ) {
      return {
        id: "health",
        label: "Health Endpoint (/api/health)",
        status: "pass",
        url,
        httpStatus: res.status,
        summary: `HTTP 200 OK · storageMode=${storageMode} (production multi-tenant ready)`,
        details,
      };
    }

    if (storageMode) {
      return {
        id: "health",
        label: "Health Endpoint (/api/health)",
        status: "warn",
        url,
        httpStatus: res.status,
        summary: `HTTP 200 OK · storageMode=${storageMode} (set DATABASE_URL to switch from ${storageMode} to postgres before scaling)`,
        details,
      };
    }

    return {
      id: "health",
      label: "Health Endpoint (/api/health)",
      status: "warn",
      url,
      httpStatus: res.status,
      summary:
        "HTTP 200 OK · storageMode not reported (use @amos/app-sdk health helper to expose postgres RLS status)",
      details,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Network request failed";
    return {
      id: "health",
      label: "Health Endpoint (/api/health)",
      status: "fail",
      url,
      httpStatus: null,
      summary: `Could not reach /api/health: ${message}`,
    };
  }
}

async function checkAgentCard(
  appUrl: string,
  fetchFn: typeof fetch,
): Promise<{ check: ReadinessCheck; parsed: ParsedAgentCard | null }> {
  const url = `${appUrl}/.well-known/agent.json`;
  try {
    const res = await safePublicFetch(url, "application/json", fetchFn);
    if (res.status !== 200) {
      return {
        check: {
          id: "agent_card",
          label: "Agent Card (/.well-known/agent.json)",
          status: "fail",
          url,
          httpStatus: res.status,
          summary: `Expected HTTP 200 from /.well-known/agent.json, got HTTP ${res.status}`,
        },
        parsed: null,
      };
    }

    let data: Record<string, unknown>;
    try {
      const json = await res.json();
      if (!json || typeof json !== "object" || Array.isArray(json)) {
        throw new Error("Root JSON must be an object");
      }
      data = json as Record<string, unknown>;
    } catch {
      return {
        check: {
          id: "agent_card",
          label: "Agent Card (/.well-known/agent.json)",
          status: "fail",
          url,
          httpStatus: res.status,
          summary: "HTTP 200 returned, but /.well-known/agent.json is not valid JSON",
        },
        parsed: null,
      };
    }

    const entrypoints =
      data.entrypoints && typeof data.entrypoints === "object"
        ? (data.entrypoints as Record<string, unknown>)
        : null;
    const governanceRails =
      data.governance_rails && typeof data.governance_rails === "object"
        ? (data.governance_rails as Record<string, unknown>)
        : null;
    const receipts =
      data.receipts && typeof data.receipts === "object"
        ? (data.receipts as Record<string, unknown>)
        : null;

    const rawMcp = data.mcp_endpoint ?? entrypoints?.mcp ?? null;
    const mcpEndpoint =
      typeof rawMcp === "string" && rawMcp.trim() ? rawMcp.trim() : null;

    const rawReceiptSchema =
      data.receipt_schema ??
      governanceRails?.receipt_schema ??
      receipts?.schema ??
      null;
    const receiptSchema =
      typeof rawReceiptSchema === "string" && rawReceiptSchema.trim()
        ? rawReceiptSchema.trim()
        : null;

    const mcpTools: string[] = Array.isArray(data.mcp_tools)
      ? data.mcp_tools
          .map((t) => {
            if (typeof t === "string") return t;
            if (t && typeof t === "object" && typeof (t as { name?: unknown }).name === "string") {
              return (t as { name: string }).name;
            }
            return null;
          })
          .filter((v): v is string => Boolean(v))
      : [];

    const capabilities: string[] = Array.isArray(data.capabilities)
      ? data.capabilities.filter((c): c is string => typeof c === "string")
      : [];

    const parsed: ParsedAgentCard = {
      name: typeof data.name === "string" ? data.name : undefined,
      description:
        typeof data.description === "string" ? data.description : undefined,
      mcpEndpoint,
      receiptSchema,
      mcpTools,
      capabilities,
    };

    const details = {
      name: parsed.name ?? null,
      mcp_endpoint: mcpEndpoint,
      receipt_schema: receiptSchema,
      mcp_tools_count: mcpTools.length,
    };

    if (!mcpEndpoint) {
      return {
        check: {
          id: "agent_card",
          label: "Agent Card (/.well-known/agent.json)",
          status: "fail",
          url,
          httpStatus: res.status,
          summary:
            "Valid agent.json returned, but missing required mcp_endpoint field",
          details,
        },
        parsed,
      };
    }

    if (receiptSchema === "amos.receipt.v2") {
      return {
        check: {
          id: "agent_card",
          label: "Agent Card (/.well-known/agent.json)",
          status: "pass",
          url,
          httpStatus: res.status,
          summary: `HTTP 200 OK · mcp_endpoint=${mcpEndpoint} · receipt_schema=amos.receipt.v2`,
          details,
        },
        parsed,
      };
    }

    return {
      check: {
        id: "agent_card",
        label: "Agent Card (/.well-known/agent.json)",
        status: "warn",
        url,
        httpStatus: res.status,
        summary: `HTTP 200 OK · mcp_endpoint=${mcpEndpoint} · receipt_schema=${receiptSchema ?? "missing"} (recommended: amos.receipt.v2)`,
        details,
      },
      parsed,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Network request failed";
    return {
      check: {
        id: "agent_card",
        label: "Agent Card (/.well-known/agent.json)",
        status: "fail",
        url,
        httpStatus: null,
        summary: `Could not reach /.well-known/agent.json: ${message}`,
      },
      parsed: null,
    };
  }
}

async function checkLlmsTxt(
  appUrl: string,
  fetchFn: typeof fetch,
): Promise<ReadinessCheck> {
  const url = `${appUrl}/llms.txt`;
  try {
    const res = await safePublicFetch(url, "text/plain, text/markdown", fetchFn);
    if (res.status !== 200) {
      return {
        id: "llms_txt",
        label: "Agent Docs (/llms.txt)",
        status: "fail",
        url,
        httpStatus: res.status,
        summary: `Expected HTTP 200 from /llms.txt, got HTTP ${res.status}`,
      };
    }

    const text = await res.text();
    const trimmed = text.trim();
    if (trimmed.length < 20) {
      return {
        id: "llms_txt",
        label: "Agent Docs (/llms.txt)",
        status: "fail",
        url,
        httpStatus: res.status,
        summary: "/llms.txt returned HTTP 200 but body is empty or too short (< 20 chars)",
        details: { bytes: text.length },
      };
    }

    return {
      id: "llms_txt",
      label: "Agent Docs (/llms.txt)",
      status: "pass",
      url,
      httpStatus: res.status,
      summary: `HTTP 200 OK · ${text.length} bytes of agent-readable documentation`,
      details: {
        bytes: text.length,
        preview: trimmed.slice(0, 140),
      },
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Network request failed";
    return {
      id: "llms_txt",
      label: "Agent Docs (/llms.txt)",
      status: "fail",
      url,
      httpStatus: null,
      summary: `Could not reach /llms.txt: ${message}`,
    };
  }
}

function checkCheckoutUrl(checkoutUrl?: string): ReadinessCheck {
  if (!checkoutUrl) {
    return {
      id: "checkout_url",
      label: "Stripe Checkout Link (Optional)",
      status: "warn",
      summary:
        "No Stripe checkout_url supplied (optional for free apps; attach a https://buy.stripe.com/... link via Stripe Connect to keep 95%)",
      details: {
        provided: false,
        valid_stripe_payment_link: false,
      },
    };
  }

  if (STRIPE_PAYMENT_LINK_REGEX.test(checkoutUrl)) {
    return {
      id: "checkout_url",
      label: "Stripe Checkout Link",
      status: "pass",
      url: checkoutUrl,
      summary: "Valid Stripe Payment Link format (https://buy.stripe.com/...)",
      details: {
        provided: true,
        valid_stripe_payment_link: true,
      },
    };
  }

  return {
    id: "checkout_url",
    label: "Stripe Checkout Link",
    status: "fail",
    url: checkoutUrl,
    summary:
      "checkout_url must be a Stripe Payment Link starting with https://buy.stripe.com/...",
    details: {
      provided: true,
      valid_stripe_payment_link: false,
    },
  };
}

export async function verifyAndBuildPublishListing(
  input: ValidatedPublishInput,
  options?: { fetchFn?: typeof fetch },
): Promise<PublishVerificationResult> {
  const fetchFn = options?.fetchFn ?? globalThis.fetch;
  const verifiedAt = new Date().toISOString();

  const [healthCheck, agentCardResult, llmsCheck] = await Promise.all([
    checkHealth(input.app_url, fetchFn),
    checkAgentCard(input.app_url, fetchFn),
    checkLlmsTxt(input.app_url, fetchFn),
  ]);
  const checkoutCheck = checkCheckoutUrl(input.checkout_url);

  const checks: ReadinessCheck[] = [
    healthCheck,
    agentCardResult.check,
    llmsCheck,
    checkoutCheck,
  ];

  const failuresCount = checks.filter((c) => c.status === "fail").length;
  const warningsCount = checks.filter((c) => c.status === "warn").length;
  const readyForListing = failuresCount === 0;

  const offeringEntry: OfferingEntry = {
    app_slug: input.slug,
    marketplace_slug: input.slug,
    site_slug: input.slug,
    name: input.name,
    pricing_label: input.pricing_label,
    primary_amount_cents: parsePrimaryAmountCents(input.pricing_label),
    currency: "usd",
    interval: "month",
    checkout_url: input.checkout_url ?? null,
    allow_promotion_codes: true,
    promo_badge: null,
    landing_page_url: input.landing_page_url ?? null,
    live_app_url: input.app_url,
    builder: input.builder,
    repo_url: input.repo_url ?? null,
    category: input.category,
    verified_at: verifiedAt,
  };

  const agentDesc = agentCardResult.parsed?.description;
  const derivedTagline = agentDesc
    ? agentDesc.length > 140
      ? `${agentDesc.slice(0, 137).trim()}...`
      : agentDesc
    : `Governed standalone AMOS app by ${input.builder} with MCP tools and immutable operation receipts.`;

  const catalogSnippet: CatalogSnippet = {
    slug: input.slug,
    name: input.name,
    tagline: derivedTagline,
    description:
      agentDesc ??
      `${input.name} is a standalone AMOS application built by ${input.builder} on @amos/app-sdk with tenant isolation, human approval gates, and machine-readable MCP discovery.`,
    category: input.category,
    status: "live",
    productShape: "standalone-app",
    builder: input.builder,
    pricingLabel: input.pricing_label,
    billingModel: input.checkout_url
      ? "Standalone AMOS App + Stripe Connect (95% creator / 5% platform)"
      : "Standalone AMOS App",
    launchUrl: input.app_url,
    liveAppUrl: input.app_url,
    ...(input.checkout_url ? { checkoutUrl: input.checkout_url } : {}),
    ...(input.landing_page_url
      ? { landingPageUrl: input.landing_page_url }
      : {}),
    agentCardUrl: `${input.app_url}/.well-known/agent.json`,
    ...(input.repo_url ? { docsUrl: input.repo_url } : {}),
    source: "amos-offerings-sync",
    capabilities:
      agentCardResult.parsed?.capabilities &&
      agentCardResult.parsed.capabilities.length > 0
        ? agentCardResult.parsed.capabilities.slice(0, 6)
        : [
            "Live standalone web workspace hosted on public HTTPS",
            `MCP tool endpoint (${agentCardResult.parsed?.mcpEndpoint ?? "/api/mcp"})`,
            "Agent-readable /.well-known/agent.json and /llms.txt",
          ],
    governedRails: [
      healthCheck.details?.storageMode === "postgres"
        ? "PostgreSQL FORCE RLS multi-tenant persistence"
        : "AMOS governed persistence & health verification",
      agentCardResult.parsed?.receiptSchema === "amos.receipt.v2"
        ? "Immutable OperationReceipt v2 (amos.receipt.v2)"
        : "Human approval gates & audit receipts",
      "Stripe Connect direct payouts (creator keeps 95%)",
    ],
  };

  const branchName = `listing/${input.slug}`;
  const prInstructions: PrInstructions = {
    target_repo: "amos-labs/amos-apps",
    target_file: "offerings.json",
    target_url:
      "https://github.com/amos-labs/amos-apps/blob/main/offerings.json",
    marketplace_repo: "amos-labs/amos-marketplace",
    steps: [
      "Fork or branch `amos-labs/amos-apps` from `main`.",
      "Append `offering_entry` to the `offerings` array in `offerings.json`.",
      "For a rich directory card and custom install guide, optionally add `catalog_snippet` to `src/lib/catalog.ts` in `amos-labs/amos-marketplace`.",
      "Open a Pull Request — once merged, `marketplace.amoslabs.com` automatically syncs `offerings.json` within 60 seconds (ISR) with zero Docker rebuild required.",
    ],
    gh_cli_command: `gh repo clone amos-labs/amos-apps && cd amos-apps && git checkout -b ${branchName}
# Append offering_entry to offerings.json (offerings[] array), then:
git add offerings.json
git commit -m "feat(marketplace): list ${input.slug} (${input.name})"
git push -u origin ${branchName}
gh pr create --repo amos-labs/amos-apps --title "List ${input.name} on AMOS Marketplace" --body "Verified via POST https://marketplace.amoslabs.com/api/publish"`,
  };

  return {
    ok: true,
    ready_for_listing: readyForListing,
    warnings_count: warningsCount,
    failures_count: failuresCount,
    verified_at: verifiedAt,
    checks,
    offering_entry: offeringEntry,
    catalog_snippet: catalogSnippet,
    pr_instructions: prInstructions,
  };
}

export function handlePublishOptions(): Response {
  return new Response(null, {
    status: 204,
    headers: PUBLISH_CORS_HEADERS,
  });
}

export async function handlePublishPost(
  request: Request,
  options?: {
    fetchFn?: typeof fetch;
    rateLimit?: PublishRateLimitOptions | false;
  },
): Promise<Response> {
  let rateHeaders: Record<string, string> = {};
  if (options?.rateLimit !== false) {
    const clientIp = extractClientIp(request);
    const decision = checkPublishRateLimit(clientIp, options?.rateLimit);
    rateHeaders = {
      "X-RateLimit-Limit": String(decision.limit),
      "X-RateLimit-Remaining": String(decision.remaining),
      "X-RateLimit-Reset": String(Math.ceil(decision.resetAtMs / 1000)),
    };
    if (!decision.allowed) {
      return Response.json(
        {
          ok: false,
          error:
            "Rate limit exceeded for POST /api/publish. Please wait before retrying.",
          retry_after_seconds: decision.retryAfterSeconds,
        },
        {
          status: 429,
          headers: {
            ...PUBLISH_CORS_HEADERS,
            ...rateHeaders,
            "Retry-After": String(decision.retryAfterSeconds),
          },
        },
      );
    }
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return Response.json(
      {
        ok: false,
        error: "Invalid JSON request body",
        field_errors: {},
      },
      {
        status: 400,
        headers: {
          ...PUBLISH_CORS_HEADERS,
          ...rateHeaders,
        },
      },
    );
  }

  const validation = validatePublishInput(rawBody);
  if (!validation.ok) {
    return Response.json(
      {
        ok: false,
        error: validation.error,
        field_errors: validation.field_errors,
      },
      {
        status: 400,
        headers: {
          ...PUBLISH_CORS_HEADERS,
          ...rateHeaders,
        },
      },
    );
  }

  const result = await verifyAndBuildPublishListing(validation.data, options);
  return Response.json(result, {
    status: 200,
    headers: {
      ...PUBLISH_CORS_HEADERS,
      ...rateHeaders,
    },
  });
}
