import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

test("health route returns 200 ok for AMOS deploy checks", async () => {
  const { GET } = await import("../src/app/api/health/route.ts");
  const response = await GET();
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.ok, true);
  assert.equal(body.service, "amos-marketplace");
});

test("marketplace ships agent-readable discovery files", () => {
  const root = process.cwd();
  const agentJson = JSON.parse(
    fs.readFileSync(path.join(root, "public/.well-known/agent.json"), "utf8"),
  );
  assert.equal(agentJson.slug, "amos-marketplace");
  assert.equal(
    agentJson.entrypoints.catalog_api,
    "https://marketplace.amoslabs.com/api/catalog",
  );
  assert.ok(fs.existsSync(path.join(root, "public/llms.txt")));
});

test("catalog library returns all commercial apps and micro-businesses with implementation guides", async () => {
  const { getCommercialCatalog, getListingBySlug, filterCatalog } = await import(
    "../src/lib/catalog.ts"
  );
  const all = getCommercialCatalog();
  assert.ok(all.length >= 14, `expected >= 14 listings, got ${all.length}`);

  for (const item of all) {
    assert.ok(
      item.implementation,
      `${item.slug} must define an implementation guide`,
    );
    assert.ok(
      item.implementation.methods.length >= 1,
      `${item.slug} must include at least one implementation method`,
    );
    for (const method of item.implementation.methods) {
      assert.ok(
        method.steps.length >= 2,
        `${item.slug}/${method.id} must include clear step-by-step instructions`,
      );
    }
  }

  assert.ok(getListingBySlug("amos-rfp-radar"));
  assert.ok(getListingBySlug("amos-invoice-recovery"));
  assert.ok(getListingBySlug("amos-ceu-concierge"));
  assert.ok(getListingBySlug("amos-winback-engine"));
  assert.ok(getListingBySlug("nuvola-promo-prep"));
  assert.ok(getListingBySlug("nuvola-audit-pack"));
  assert.ok(getListingBySlug("nuvola-ce-passport"));
  assert.ok(getListingBySlug("nuvola-roll-call"));
  assert.ok(getListingBySlug("nuvola-instructor-studio"));

  const matched = filterCatalog({ query: "law firm" });
  assert.ok(matched.some((m) => m.slug === "law-firm-matter-kit"));
});

test("mergeNuvolaCatalog updates existing Nuvola listings (including live pricing) and appends newly published ones", async () => {
  const { getCommercialCatalog, mergeNuvolaCatalog } = await import(
    "../src/lib/catalog.ts"
  );
  const base = getCommercialCatalog();
  const merged = mergeNuvolaCatalog(base, [
    {
      slug: "promo_prep",
      name: "Promotional Exam Prep Coach",
      tier: "paid",
      billing_model: "both",
      member_monthly_price_cents: 2400,
      monthly_price_cents: 9900,
      launchable: true,
      agent_card_url: "https://promo.amoslabs.com/.well-known/agent.json",
    },
    {
      slug: "audit_pack",
      name: "Chief & Training Coordinator Audit Pack",
      tier: "free",
      billing_model: "free",
      monthly_price_cents: 0,
      member_monthly_price_cents: 0,
    },
    {
      slug: "brand_new_creator_addon",
      name: "Brand New Creator Add-on",
      author: "External Creator",
      description: "Fresh add-on published in Nuvola dashboard.",
      tier: "paid",
      member_monthly_price_cents: 1500,
      launchable: true,
      scopes_requested: ["courses.read"],
      tools: [{ name: "custom_drill" }],
    },
  ]);

  const promo = merged.find((i) => i.slug === "nuvola-promo-prep");
  assert.ok(promo);
  assert.equal(promo.status, "live");
  assert.equal(promo.source, "nuvola-sync");
  assert.equal(promo.pricingLabel, "$24/mo member · $99/mo academy");
  assert.equal(
    promo.agentCardUrl,
    "https://promo.amoslabs.com/.well-known/agent.json",
  );

  const audit = merged.find((i) => i.slug === "nuvola-audit-pack");
  assert.ok(audit);
  assert.equal(audit.pricingLabel, "Free");

  const appended = merged.find((i) => i.slug === "nuvola-brand-new-creator-addon");
  assert.ok(appended);
  assert.equal(appended.source, "nuvola-sync");
  assert.equal(appended.pricingLabel, "$15/mo member");
});

test("mergeAmosOfferings matches by marketplace_slug or app_slug and updates pricing, checkout, promoBadge, landingPageUrl, and liveAppUrl", async () => {
  const { getCommercialCatalog, mergeAmosOfferings } = await import(
    "../src/lib/catalog.ts"
  );
  const base = getCommercialCatalog();
  const merged = mergeAmosOfferings(base, [
    {
      app_slug: "amos-law-intake",
      marketplace_slug: "law-firm-matter-kit",
      pricing_label: "$129/mo launch special",
      checkout_url: "https://buy.stripe.com/live-law-promo",
      promo_badge: "Launch Special · Save 15%",
      landing_page_url: "https://platform.custom.amoslabs.com/s/law-intake-desk",
      live_app_url: "https://law-live.custom.amoslabs.com",
    },
    {
      app_slug: "amos-rfp-radar",
      pricing_label: "$179/mo early bird",
      checkout_url: "https://buy.stripe.com/live-rfp-promo",
      promo_badge: null,
      landing_page_url: "https://platform.custom.amoslabs.com/s/rfp-radar",
      live_app_url: "https://rfp-live.custom.amoslabs.com",
    },
  ]);

  const law = merged.find((i) => i.slug === "law-firm-matter-kit");
  assert.ok(law);
  assert.equal(law.pricingLabel, "$129/mo launch special");
  assert.equal(law.checkoutUrl, "https://buy.stripe.com/live-law-promo");
  assert.equal(law.promoBadge, "Launch Special · Save 15%");
  assert.equal(
    law.landingPageUrl,
    "https://platform.custom.amoslabs.com/s/law-intake-desk",
  );
  assert.equal(law.liveAppUrl, "https://law-live.custom.amoslabs.com");
  assert.equal(law.source, "amos-offerings-sync");

  const rfp = merged.find((i) => i.slug === "amos-rfp-radar");
  assert.ok(rfp);
  assert.equal(rfp.pricingLabel, "$179/mo early bird");
  assert.equal(rfp.promoBadge, null);
  assert.equal(
    rfp.landingPageUrl,
    "https://platform.custom.amoslabs.com/s/rfp-radar",
  );
});

test("all 6 AMOS micro-businesses carry synced Stripe Connect checkout links and mergeAmosOfferings appends newly published offerings", async () => {
  const { getCommercialCatalog, mergeAmosOfferings } = await import(
    "../src/lib/catalog.ts"
  );
  const base = getCommercialCatalog();
  const expectedCheckouts = {
    "law-firm-matter-kit": "https://buy.stripe.com/28EaEXfyI7BN0dJ1jX5os00",
    "amos-invoice-recovery": "https://buy.stripe.com/4gM7sL86g8FR9Oj1jX5os01",
    "amos-crm-marketing": "https://buy.stripe.com/9B63cvaeocW7bWr9Qt5os02",
    "amos-ceu-concierge": "https://buy.stripe.com/28EcN55Y83lx4tZ8Mp5os03",
    "amos-winback-engine": "https://buy.stripe.com/3cIbJ1dqA7BNf8D1jX5os04",
    "amos-rfp-radar": "https://buy.stripe.com/4gM14ngCMbS32lRbYB5os05",
  };
  for (const [slug, url] of Object.entries(expectedCheckouts)) {
    const item = base.find((entry) => entry.slug === slug);
    assert.ok(item, `Missing catalog item ${slug}`);
    assert.equal(item.checkoutUrl, url);
    assert.ok(item.landingPageUrl);
  }

  const merged = mergeAmosOfferings(base, [
    {
      app_slug: "amos-field-dispatch",
      marketplace_slug: "amos-field-dispatch",
      name: "Field Dispatch Desk",
      pricing_label: "$89/mo per crew",
      checkout_url: "https://buy.stripe.com/fieldDispatch123",
      live_app_url: "https://dispatch.custom.amoslabs.com/",
      builder: "Third-Party Builder",
      category: "vertical-saas",
    },
  ]);
  const added = merged.find((entry) => entry.slug === "amos-field-dispatch");
  assert.ok(added);
  assert.equal(added.checkoutUrl, "https://buy.stripe.com/fieldDispatch123");
  assert.equal(added.liveAppUrl, "https://dispatch.custom.amoslabs.com");
  assert.equal(
    added.agentCardUrl,
    "https://dispatch.custom.amoslabs.com/.well-known/agent.json",
  );
  assert.equal(added.source, "amos-offerings-sync");
});

test("getSyncedCommercialCatalog fetches both feeds in parallel with graceful fallback when one fails", async (t) => {
  const { getSyncedCommercialCatalog } = await import("../src/lib/catalog.ts");

  const originalNuvola = process.env.NUVOLA_CATALOG_URL;
  const originalOfferings = process.env.AMOS_OFFERINGS_URL;
  process.env.NUVOLA_CATALOG_URL = "https://nuvola.test/catalog.json";
  process.env.AMOS_OFFERINGS_URL = "https://offerings.test/offerings.json";
  t.after(() => {
    if (originalNuvola === undefined) delete process.env.NUVOLA_CATALOG_URL;
    else process.env.NUVOLA_CATALOG_URL = originalNuvola;
    if (originalOfferings === undefined) delete process.env.AMOS_OFFERINGS_URL;
    else process.env.AMOS_OFFERINGS_URL = originalOfferings;
  });

  t.mock.method(globalThis, "fetch", async (url) => {
    const href = String(url);
    if (href.includes("nuvola.test")) {
      throw new Error("Nuvola temporarily unreachable");
    }
    if (href.includes("offerings.test")) {
      return Response.json({
        offerings: [
          {
            app_slug: "amos-invoice-recovery",
            marketplace_slug: "amos-invoice-recovery",
            pricing_label: "$79/mo spring promo",
            promo_badge: "Spring Cash-Flow Promo",
            landing_page_url:
              "https://platform.custom.amoslabs.com/s/invoice-recovery-desk",
          },
        ],
      });
    }
    throw new Error(`Unexpected URL ${href}`);
  });

  const synced = await getSyncedCommercialCatalog();
  assert.ok(synced.length >= 14);
  const invoice = synced.find((i) => i.slug === "amos-invoice-recovery");
  assert.ok(invoice);
  assert.equal(invoice.pricingLabel, "$79/mo spring promo");
  assert.equal(invoice.promoBadge, "Spring Cash-Flow Promo");
  assert.equal(
    invoice.landingPageUrl,
    "https://platform.custom.amoslabs.com/s/invoice-recovery-desk",
  );
});

test("catalog env override falls back safely on malformed JSON", async (t) => {
  const original = process.env.AMOS_MARKETPLACE_CATALOG_JSON;
  process.env.AMOS_MARKETPLACE_CATALOG_JSON = "{not-valid-json";
  t.after(() => {
    if (original === undefined) delete process.env.AMOS_MARKETPLACE_CATALOG_JSON;
    else process.env.AMOS_MARKETPLACE_CATALOG_JSON = original;
  });
  const { getCommercialCatalog } = await import("../src/lib/catalog.ts");
  assert.ok(getCommercialCatalog().length >= 14);
});
