import { DealWorkspaceView } from "@/components/deal-room/workspace/deal-workspace-view";

/** Cache Components: client pathname hooks stream behind Suspense in the view. */
export const instant = false;

export default function DealWorkspacePage() {
  return <DealWorkspaceView />;
}
