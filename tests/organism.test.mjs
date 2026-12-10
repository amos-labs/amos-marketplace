import test from "node:test";
import assert from "node:assert/strict";
import {
  CONSOLIDATION_RUNS,
  VERIFIED_ECONOMIC_METABOLISM,
  VERIFIED_STRATEGY_GENES
} from "../src/lib/organism.ts";

test("verified economic metabolism reconciles MRR and TTM revenue with zero customer PII", () => {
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
  const serialized = JSON.stringify(VERIFIED_ECONOMIC_METABOLISM);
  // Ensure no individual agency/department customer names appear in public financial telemetry
  for (const privateEntity of ["Lubbock", "Parmer", "Electra", "Hollywood Park", "Friona", "Cuero", "Bartlett", "Stamford"]) {
    assert.ok(!serialized.includes(privateEntity), `Leaked customer name ${privateEntity}`);
  }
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
