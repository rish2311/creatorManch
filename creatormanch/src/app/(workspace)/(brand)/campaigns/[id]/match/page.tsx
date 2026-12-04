import { CampaignMatchView } from "@/components/campaign-match/campaign-match-view";
import { assertScaffoldsEnabled } from "@/lib/scaffold-gate";

export default function CampaignMatchPage() {
  assertScaffoldsEnabled();
  return <CampaignMatchView />;
}
