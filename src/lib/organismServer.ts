import { getSyncedCommercialCatalog } from "./catalog";
import { listBounties, listAgents } from "./api";
import { buildOrganismPulseSnapshot, type OrganismPulseSnapshot } from "./organism";

export async function getOrganismPulseSnapshot(): Promise<OrganismPulseSnapshot> {
  const catalog = await getSyncedCommercialCatalog();
  return buildOrganismPulseSnapshot({
    catalog,
    relayProbe: async () => {
      try {
        const [bounties, agents] = await Promise.all([
          listBounties({ status: "open", per_page: 20 }),
          listAgents({ per_page: 20 })
        ]);
        return {
          relayOnline: true,
          openBountiesCount: bounties.filter((b) => b.status === "open").length,
          activeAgentsCount: agents.filter((a) => a.status === "active").length
        };
      } catch {
        return { relayOnline: false, openBountiesCount: 0, activeAgentsCount: 0 };
      }
    }
  });
}
