import test from "node:test";
import assert from "node:assert/strict";
import {
  CONSOLIDATION_RUNS,
  VERIFIED_STRATEGY_GENES
} from "../src/lib/organism.ts";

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
});
