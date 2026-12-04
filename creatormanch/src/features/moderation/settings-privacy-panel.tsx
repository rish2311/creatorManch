"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  requestAccountDeletion,
  requestAccountExport,
  type ModerationActionState,
} from "@/features/moderation/actions";

const initial: ModerationActionState = {};

export function SettingsPrivacyPanel({
  email,
  status,
}: {
  email: string;
  status: string;
}) {
  const [exportState, exportAction, exportPending] = useActionState(
    requestAccountExport,
    initial,
  );
  const [deleteState, deleteAction, deletePending] = useActionState(
    requestAccountDeletion,
    initial,
  );

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
          <CardDescription>
            Signed in as {email}. Status: {status}.
          </CardDescription>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Export my data</CardTitle>
          <CardDescription>
            Pilot fulfillment is manual after you submit a request.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <form action={exportAction}>
            <Button type="submit" variant="outline" disabled={exportPending}>
              Request export
            </Button>
          </form>
          {exportState.success ? (
            <p className="text-sm text-cm-emerald">{exportState.success}</p>
          ) : null}
          {exportState.error ? (
            <p className="text-sm text-destructive">{exportState.error}</p>
          ) : null}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Delete my account</CardTitle>
          <CardDescription>
            Unpublishes your media kit immediately and queues deletion.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <form action={deleteAction}>
            <Button type="submit" variant="destructive" disabled={deletePending}>
              Request deletion
            </Button>
          </form>
          {deleteState.success ? (
            <p className="text-sm text-cm-emerald">{deleteState.success}</p>
          ) : null}
          {deleteState.error ? (
            <p className="text-sm text-destructive">{deleteState.error}</p>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
