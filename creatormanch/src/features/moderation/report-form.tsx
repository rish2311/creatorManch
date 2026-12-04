"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  reportProfile,
  type ModerationActionState,
} from "@/features/moderation/actions";

const initial: ModerationActionState = {};

export function ReportForm({ defaultUsername }: { defaultUsername: string }) {
  const [state, action, pending] = useActionState(reportProfile, initial);

  return (
    <form action={action} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="username">Username</Label>
        <Input
          id="username"
          name="username"
          defaultValue={defaultUsername}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="reason">Reason</Label>
        <Input id="reason" name="reason" required minLength={3} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="details">Details (optional)</Label>
        <Input id="details" name="details" />
      </div>
      {state.error ? (
        <p className="text-sm text-destructive">{state.error}</p>
      ) : null}
      {state.success ? (
        <p className="text-sm text-cm-emerald">{state.success}</p>
      ) : null}
      <Button type="submit" disabled={pending}>
        Submit report
      </Button>
    </form>
  );
}
