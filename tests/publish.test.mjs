import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

test("validatePublicHttpsUrl rejects non-HTTPS, localhost, private IPs, IPv6 loopback/ULA, and internal hosts", async () => {
  const { validatePublicHttpsUrl } = await import("../src/lib/publish.ts");

  const blockedUrls = [
    "http://example.com",
    "ftp://example.com/file",
    "javascript:alert(1)",
    "https://user:pass@example.com",
    "https://localhost",
    "https://localhost:3000",
    "https://app.localhost",
    "https://127.0.0.1",
    "https://127.12.34.56",
    "https://10.0.0.1",
    "https://10.255.255.254",
    "https://169.254.169.254/latest/meta-data/",
    "https://192.168.1.1",
    "https://172.16.0.1",
    "https://172.24.10.2",
    "https://172.31.255.254",
    "https://0.0.0.0",
    "https://100.64.0.1",
    "https://[::1]",
    "https://[::1]:3000",
    "https://[::ffff:127.0.0.1]",
    "https://[::ffff:169.254.169.254]",
    "https://[fe80::1]",
    "https://[fc00::1]",
    "https://[fd12:3456::1]",
    "https://metadata.google.internal",
    "https://db.service.internal",
    "https://printer.local",
    "https://intranet",
  ];

  for (const url of blockedUrls) {
    const res = validatePublicHttpsUrl(url, "app_url");
    assert.equal(
      res.ok,
      false,
      `Expected SSRF/invalid URL to be rejected: ${url}`,
    );
  }

  const allowedUrls = [
    "https://amos-labs-amos-law-intake.custom.amoslabs.com",
    "https://my-app.example.com/",
    "https://172.15.0.1",
    "https://172.32.0.1",
    "https://buy.stripe.com/28EaEXfyI7BN0dJ1jX5os00",
  ];

  for (const url of allowedUrls) {
    const res = validatePublicHttpsUrl(url, "app_url");
    assert.equal(res.ok, true, `Expected public HTTPS URL to pass: ${url}`);
  }
});

test("validatePublishInput enforces required fields, slug format, category, and optional URLs", async () => {
  const { validatePublishInput } = await import("../src/lib/publish.ts");

  const empty = validatePublishInput({});
  assert.equal(empty.ok, false);
  assert.ok(empty.field_errors.name);
  assert.ok(empty.field_errors.slug);
  assert.ok(empty.field_errors.app_url);
  assert.ok(empty.field_errors.pricing_label);
  assert.ok(empty.field_errors.builder);

  const badSlugAndCategory = validatePublishInput({
    name: "Test App",
    slug: "Bad_Slug!",
    app_url: "https://app.example.com",
    pricing_label: "$29/mo",
    builder: "Test Studio",
    category: "invalid-cat",
    landing_page_url: "http://169.254.169.254/latest/meta-data",
    repo_url: "https://git.internal/repo",
  });
  assert.equal(badSlugAndCategory.ok, false);
  assert.ok(badSlugAndCategory.field_errors.slug);
  assert.ok(badSlugAndCategory.field_errors.category);
  assert.ok(badSlugAndCategory.field_errors.landing_page_url);
  assert.ok(badSlugAndCategory.field_errors.repo_url);

  const valid = validatePublishInput({
    name: "Roofing Recovery Desk",
    slug: "roofing-recovery-desk",
    app_url: "https://roofing.example.com/",
    checkout_url: "https://buy.stripe.com/abc123XYZ",
    pricing_label: "$99/mo starter · $199/mo pro",
    builder: "Acme Builders",
    category: "vertical-saas",
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.data.app_url, "https://roofing.example.com");
  assert.equal(valid.data.category, "vertical-saas");
});

test("POST /api/publish verifies a fully production-ready @amos/app-sdk app with 0 warnings and 0 failures", async () => {
  const { handlePublishPost } = await import("../src/lib/publish.ts");

  const mockFetch = async (url) => {
    const href = String(url);
    if (href === "https://ready-app.example.com/api/health") {
      return Response.json({
        ok: true,
        service: "ready-app",
        version: "1.2.0",
        storageMode: "postgres",
      });
    }
    if (href === "https://ready-app.example.com/.well-known/agent.json") {
      return Response.json({
        name: "Ready Governed App",
        slug: "ready-app",
        description: "Production-ready AMOS vertical SaaS app.",
        mcp_endpoint: "/api/mcp",
        receipt_schema: "amos.receipt.v2",
        capabilities: ["tenant_rls", "approval_queue"],
        mcp_tools: [{ name: "list_items" }, { name: "approve_item" }],
      });
    }
    if (href === "https://ready-app.example.com/llms.txt") {
      return new Response(
        "# Ready Governed App\n\nAgent-readable documentation and MCP endpoints for ready-app.",
        { status: 200, headers: { "Content-Type": "text/plain" } },
      );
    }
    throw new Error(`Unexpected fetch URL: ${href}`);
  };

  const req = new Request("https://marketplace.amoslabs.com/api/publish", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Ready Governed App",
      slug: "ready-app",
      app_url: "https://ready-app.example.com",
      checkout_url: "https://buy.stripe.com/testLink1234",
      landing_page_url: "https://platform.custom.amoslabs.com/s/ready-app",
      pricing_label: "$79/mo starter · $199/mo team",
      builder: "Omarchy Studio",
      repo_url: "https://github.com/omarchy-studio/ready-app",
      category: "vertical-saas",
    }),
  });

  const res = await handlePublishPost(req, { fetchFn: mockFetch });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("Access-Control-Allow-Origin"), "*");

  const payload = await res.json();
  assert.equal(payload.ok, true);
  assert.equal(payload.ready_for_listing, true);
  assert.equal(payload.warnings_count, 0);
  assert.equal(payload.failures_count, 0);
  assert.equal(payload.checks.length, 4);
  for (const c of payload.checks) {
    assert.equal(c.status, "pass", `Expected pass for ${c.id}: ${c.summary}`);
  }

  assert.equal(payload.offering_entry.app_slug, "ready-app");
  assert.equal(payload.offering_entry.primary_amount_cents, 7900);
  assert.equal(
    payload.offering_entry.checkout_url,
    "https://buy.stripe.com/testLink1234",
  );
  assert.equal(
    payload.offering_entry.live_app_url,
    "https://ready-app.example.com",
  );
  assert.equal(
    payload.catalog_snippet.agentCardUrl,
    "https://ready-app.example.com/.well-known/agent.json",
  );
  assert.equal(payload.pr_instructions.target_repo, "amos-labs/amos-apps");
  assert.equal(payload.pr_instructions.target_file, "offerings.json");
});

test("POST /api/publish emits amber warnings for file-dev storage, missing receipt_schema v2, and omitted checkout_url", async () => {
  const { handlePublishPost } = await import("../src/lib/publish.ts");

  const mockFetch = async (url) => {
    const href = String(url);
    if (href.endsWith("/api/health")) {
      return Response.json({
        ok: true,
        service: "dev-app",
        storageMode: "file-dev",
      });
    }
    if (href.endsWith("/.well-known/agent.json")) {
      return Response.json({
        name: "Dev Preview App",
        mcp_endpoint: "/api/mcp",
      });
    }
    if (href.endsWith("/llms.txt")) {
      return new Response(
        "# Dev Preview App\n\nComplete llms.txt documentation for agents.",
        { status: 200 },
      );
    }
    throw new Error(`Unexpected fetch URL: ${href}`);
  };

  const req = new Request("https://marketplace.amoslabs.com/api/publish", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Dev Preview App",
      slug: "dev-preview-app",
      app_url: "https://dev-preview.example.com",
      pricing_label: "Free",
      builder: "Solo Builder",
    }),
  });

  const res = await handlePublishPost(req, { fetchFn: mockFetch });
  assert.equal(res.status, 200);
  const payload = await res.json();
  assert.equal(payload.ok, true);
  assert.equal(payload.ready_for_listing, true);
  assert.equal(payload.failures_count, 0);
  assert.equal(payload.warnings_count, 3);

  const byId = Object.fromEntries(payload.checks.map((c) => [c.id, c]));
  assert.equal(byId.health.status, "warn");
  assert.match(byId.health.summary, /file-dev/);
  assert.equal(byId.agent_card.status, "warn");
  assert.match(byId.agent_card.summary, /amos\.receipt\.v2/);
  assert.equal(byId.llms_txt.status, "pass");
  assert.equal(byId.checkout_url.status, "warn");
  assert.equal(payload.offering_entry.primary_amount_cents, 0);
});

test("POST /api/publish marks ready_for_listing=false when checks fail or checkout_url is not a Stripe Payment Link", async () => {
  const { handlePublishPost } = await import("../src/lib/publish.ts");

  const mockFetch = async (url) => {
    const href = String(url);
    if (href.endsWith("/api/health")) {
      return new Response("Internal Server Error", { status: 500 });
    }
    if (href.endsWith("/.well-known/agent.json")) {
      return Response.json({
        name: "Missing MCP Endpoint App",
      });
    }
    if (href.endsWith("/llms.txt")) {
      return new Response("Not Found", { status: 404 });
    }
    throw new Error(`Unexpected fetch URL: ${href}`);
  };

  const req = new Request("https://marketplace.amoslabs.com/api/publish", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Broken App",
      slug: "broken-app",
      app_url: "https://broken.example.com",
      checkout_url: "https://not-stripe.example.com/pay",
      pricing_label: "$49/mo",
      builder: "Broken Studio",
    }),
  });

  const res = await handlePublishPost(req, { fetchFn: mockFetch });
  assert.equal(res.status, 200);
  const payload = await res.json();
  assert.equal(payload.ok, true);
  assert.equal(payload.ready_for_listing, false);
  assert.equal(payload.failures_count, 4);
  for (const c of payload.checks) {
    assert.equal(c.status, "fail");
  }
});

test("POST /api/publish blocks SSRF redirect chains targeting private metadata endpoints", async () => {
  const { handlePublishPost } = await import("../src/lib/publish.ts");

  const mockFetch = async () =>
    new Response(null, {
      status: 302,
      headers: {
        Location: "http://169.254.169.254/latest/meta-data/iam/security-credentials/",
      },
    });

  const req = new Request("https://marketplace.amoslabs.com/api/publish", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Redirect Trap",
      slug: "redirect-trap",
      app_url: "https://redirector.example.com",
      pricing_label: "$10/mo",
      builder: "Red Team",
    }),
  });

  const res = await handlePublishPost(req, { fetchFn: mockFetch });
  assert.equal(res.status, 200);
  const payload = await res.json();
  assert.equal(payload.ready_for_listing, false);
  const health = payload.checks.find((c) => c.id === "health");
  assert.equal(health.status, "fail");
  assert.match(health.summary, /Blocked unsafe redirect/);
});

test("POST /api/publish returns 400 for SSRF URLs and malformed JSON, and OPTIONS returns 204 CORS", async () => {
  const { handlePublishOptions, handlePublishPost } = await import(
    "../src/lib/publish.ts"
  );

  const optsRes = handlePublishOptions();
  assert.equal(optsRes.status, 204);
  assert.equal(optsRes.headers.get("Access-Control-Allow-Origin"), "*");
  assert.match(optsRes.headers.get("Access-Control-Allow-Methods"), /POST/);

  const badJsonRes = await handlePublishPost(
    new Request("https://marketplace.amoslabs.com/api/publish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{not-json",
    }),
  );
  assert.equal(badJsonRes.status, 400);

  const ssrfRes = await handlePublishPost(
    new Request("https://marketplace.amoslabs.com/api/publish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Local SSRF",
        slug: "local-ssrf",
        app_url: "https://127.0.0.1:8080",
        pricing_label: "$10/mo",
        builder: "Red Team",
      }),
    }),
  );
  assert.equal(ssrfRes.status, 400);
  const ssrfBody = await ssrfRes.json();
  assert.equal(ssrfBody.ok, false);
  assert.ok(ssrfBody.field_errors.app_url);
});

test("public/.well-known/agent.json advertises publish_api for AI agents", () => {
  const agentJson = JSON.parse(
    fs.readFileSync(
      path.join(process.cwd(), "public/.well-known/agent.json"),
      "utf8",
    ),
  );
  assert.equal(
    agentJson.entrypoints.publish_api,
    "https://marketplace.amoslabs.com/api/publish",
  );
  assert.equal(
    agentJson.publish_contract.endpoint,
    "https://marketplace.amoslabs.com/api/publish",
  );
  assert.equal(agentJson.publish_contract.method, "POST");
});
