import test from "node:test";
import assert from "node:assert/strict";
import {
  CONSOLIDATION_RUNS,
  VERIFIED_ECONOMIC_METABOLISM,
  VERIFIED_STRATEGY_GENES,
  mergeLivePlatformEconomicPulse
} from "../src/lib/organism.ts";

test("verified economic metabolism is vertical-ambiguous, reconciles MRR & TTM, and exposes zero customer PII", () => {
  assert.equal(VERIFIED_ECONOMIC_METABOLISM.monthlyHistory.length, 12);
  const trackMrrSum = VERIFIED_ECONOMIC_METABOLISM.revenueTracks.reduce(
    (sum, t) => sum + t.mrrDollars,
    0
  );
  const trackTtmSum = VERIFIED_ECONOMIC_METABOLISM.revenueTracks.reduce(
    (sum, t) => sum + t.trailing12Dollars,
    0
  );
  assert.equal(trackMrrSum, VERIFIED_ECONOMIC_METABOLISM.headline.liveMrrDollars);
  assert.equal(trackTtmSum, VERIFIED_ECONOMIC_METABOLISM.headline.trailing12RevenueDollars);
  assert.equal(VERIFIED_ECONOMIC_METABOLISM.headline.overdueReceivablesDollars, 0);
  assert.equal(VERIFIED_ECONOMIC_METABOLISM.headline.platformRefundRatePct, 0);

  const serialized = JSON.stringify(VERIFIED_ECONOMIC_METABOLISM).toLowerCase();
  for (const forbidden of [
    "officer",
    "course",
    "tcole",
    "classen",
    "nuvola",
    "smilewise",
    "academy",
    "public-safety",
    "law-enforcement",
    "sheriff",
    "police",
    "lubbock",
    "parmer",
    "electra"
  ]) {
    assert.ok(
      !serialized.includes(forbidden),
      `Expected vertical-ambiguous financial telemetry, found '${forbidden}'`
    );
  }
});

test("mergeLivePlatformEconomicPulse folds real-time incoming Stripe Connect volume and partner incentives", () => {
  const merged = mergeLivePlatformEconomicPulse({
    base: VERIFIED_ECONOMIC_METABOLISM,
    pulseJson: {
      generated_at: "2026-12-10T19:00:00Z",
      ecosystem: {
        running_app_deployments: 16,
        connected_merchant_builders: 5,
        net_24h_cents: 29_900,
        net_7d_cents: 89_700,
        net_30d_cents: 149_500,
        net_365d_cents: 249_500,
        net_all_time_cents: 249_500,
        conversions_24h: 3,
        conversions_30d: 12,
        renewals_30d: 4,
        partner_attributed_conversions_all_time: 5
      },
      partner_flywheel: {
        first_year_partner_bps: 2000,
        lifetime_residual_partner_bps: 1500,
        marketplace_partner_bps: 1500,
        partner_commissions_earned_cents: 45_000
      },
      sovereignty_tokens: {
        amos_native_tokens_30d: 8_400_000,
        frontier_scaffolding_tokens_30d: 1_600_000,
        total_tokens_30d: 10_000_000,
        sovereign_token_share_bps_30d: 8400
      },
      monthly_connect_net_cents: {
        "2026-12": 149_500
      }
    },
    catalog: [],
    onlineOrgansCount: 13
  });

  assert.equal(merged.liveStream.pulseEndpointConnected, true);
  assert.equal(merged.liveStream.runningAppsAndExtensions, 16);
  assert.equal(merged.liveStream.connectedStripeMerchants, 5);
  assert.equal(merged.liveStream.liveConnectNet24hDollars, 299);
  assert.equal(merged.liveStream.liveConnectNet30dDollars, 1495);
  assert.equal(merged.builderIncentives.partnerFirstYearSharePct, 20);
  assert.equal(merged.builderIncentives.partnerLifetimeResidualPct, 15);
  assert.equal(merged.builderIncentives.partnerCommissionsAccruedDollars, 450);
  assert.equal(
    merged.headline.liveMrrDollars,
    VERIFIED_ECONOMIC_METABOLISM.headline.liveMrrDollars + 1495
  );
  assert.equal(
    merged.headline.trailing12RevenueDollars,
    VERIFIED_ECONOMIC_METABOLISM.headline.trailing12RevenueDollars + 2495
  );
  const dec = merged.monthlyHistory.find((m) => m.month === "2026-12");
  assert.ok(dec);
  assert.equal(dec.oneTimeDollars, 465 + 1495);
  assert.equal(dec.epoch, "organism-live");
  assert.equal(merged.liveStream.sovereigntyTokens.amosNativeTokens30d, 8_400_000);
  assert.equal(merged.liveStream.sovereigntyTokens.frontierScaffoldingTokens30d, 1_600_000);
  assert.equal(merged.liveStream.sovereigntyTokens.sovereignTokenSharePct30d, 84.0);
});

test("verified Strategy Genes carry SHA-256 digests and stay within 4096-token budget", () => {
  assert.equal(VERIFIED_STRATEGY_GENES.length, 9);
  let totalTokens = 0;
  for (const gene of VERIFIED_STRATEGY_GENES) {
    assert.match(gene.id, /^gene_[0-9a-f]{24}$/);
    assert.match(gene.digest, /^[0-9a-f]{64}$/);
    assert.ok(gene.tokens > 0);
    assert.ok(gene.statement.length > 20);
    totalTokens += gene.tokens;
  }
  assert.ok(totalTokens <= 4096, `Total Strategy Gene tokens ${totalTokens} exceeded 4096`);
});

test("consolidation runs publish cryptographic digests and transparent promotion-harness verdicts", () => {
  assert.ok(CONSOLIDATION_RUNS.length >= 3);
  for (const run of CONSOLIDATION_RUNS) {
    assert.match(run.contractDigest, /^[0-9a-f]{64}$/);
    assert.match(run.datasetManifestDigest, /^[0-9a-f]{64}$/);
    assert.match(run.trainerImageDigest, /^sha256:[0-9a-f]{64}$/);
    assert.ok(["HELD", "PROMOTED", "EVALUATING"].includes(run.harnessDecision.action));
  }
  const stage11 = CONSOLIDATION_RUNS.find((r) => r.id === "stage1-1-qwen4-all8-20261209");
  assert.ok(stage11);
  assert.equal(stage11.explicitHoldout.candidateFinalPassRate, 1.0);
  assert.equal(stage11.harnessDecision.action, "HELD");
  assert.equal(stage11.perFamily.length, 8);

  const stage12 = CONSOLIDATION_RUNS.find((r) => r.id === "stage1-2-qwen4-dpo-20261210");
  assert.ok(stage12);
  assert.equal(stage12.explicitHoldout.candidateFinalPassRate, 1.0);
  assert.equal(stage12.implicitHoldout.candidateFinalPassRate, 0.9583);
  assert.equal(stage12.harnessDecision.action, "PROMOTED");
  assert.match(stage12.ggufAdapterSha256, /^[0-9a-f]{64}$/);
  assert.equal(stage12.perFamily.length, 8);
});
