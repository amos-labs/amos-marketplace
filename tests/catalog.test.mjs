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

test("mergeNuvolaCatalog updates existing Nuvola listings and appends newly published ones", async () => {
  const { getCommercialCatalog, mergeNuvolaCatalog } = await import(
    "../src/lib/catalog.ts"
  );
  const base = getCommercialCatalog();
  const merged = mergeNuvolaCatalog(base, [
    {
      slug: "promo_prep",
      name: "Promotional Exam Prep Coach",
      tier: "paid",
      member_monthly_price_cents: 1900,
      monthly_price_cents: 7900,
      launchable: true,
      agent_card_url: "https://promo.amoslabs.com/.well-known/agent.json",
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
  assert.equal(
    promo.agentCardUrl,
    "https://promo.amoslabs.com/.well-known/agent.json",
  );

  const appended = merged.find((i) => i.slug === "nuvola-brand-new-creator-addon");
  assert.ok(appended);
  assert.equal(appended.source, "nuvola-sync");
  assert.equal(appended.pricingLabel, "$15/mo member");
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
