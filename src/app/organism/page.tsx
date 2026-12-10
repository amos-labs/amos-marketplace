import type { Metadata } from "next";
import { getOrganismPulseSnapshot } from "@/lib/organismServer";
import OrganismDashboardClient from "@/components/OrganismDashboardClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "AMOS Organism Observatory — Live Glass-Box RSI & Economic Fleet Telemetry",
  description:
    "Live public telemetry across the AMOS 4-speed continual-learning ratchet: live commercial micro-businesses, host-verified Strategy Genes, sleep-cycle QLoRA SFT + NLL-Anchored DPO consolidation, and constitutional guardrails."
};

export default async function OrganismObservatoryPage() {
  const snapshot = await getOrganismPulseSnapshot();
  return <OrganismDashboardClient initialSnapshot={snapshot} />;
}
