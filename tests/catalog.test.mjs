import assert from "node:assert/strict";
import test from "node:test";

test("health route returns 200 ok for AMOS deploy checks", async () => {
  const { GET } = await import("../src/app/api/health/route.ts");
  const response = await GET();
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.ok, true);
  assert.equal(body.service, "amos-marketplace");
});

test("catalog library returns commercial listings with complete implementation guides", async () => {
  const { getCommercialCatalog, getListingBySlug, filterCatalog } = await import(
    "../src/lib/catalog.ts"
  );
  const all = getCommercialCatalog();
  assert.ok(all.length >= 6);

  for (const item of all) {
    assert.ok(
      item.implementation,
      `${item.slug} must define an implementation guide`,
    );
    assert.ok(
      item.implementation.modeLabel.length > 0,
      `${item.slug} must have a modeLabel`,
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

  const study = getListingBySlug("study-assistant");
  assert.ok(study);
  assert.equal(study.status, "live");
  assert.equal(study.category, "education");
  assert.equal(study.implementation.mode, "nuvola-addon");

  const education = filterCatalog({ category: "education" });
  assert.ok(education.every((item) => item.category === "education"));
  assert.ok(education.some((item) => item.slug === "study-assistant"));

  const matched = filterCatalog({ query: "law firm" });
  assert.equal(matched.length, 1);
  assert.equal(matched[0].slug, "law-firm-matter-kit");
  assert.equal(matched[0].implementation.mode, "amos-template");
});

test("catalog env override falls back safely on malformed JSON", async (t) => {
  const original = process.env.AMOS_MARKETPLACE_CATALOG_JSON;
  process.env.AMOS_MARKETPLACE_CATALOG_JSON = "{not-valid-json";
  t.after(() => {
    if (original === undefined) delete process.env.AMOS_MARKETPLACE_CATALOG_JSON;
    else process.env.AMOS_MARKETPLACE_CATALOG_JSON = original;
  });
  const { getCommercialCatalog } = await import("../src/lib/catalog.ts");
  assert.ok(getCommercialCatalog().length >= 6);
});
