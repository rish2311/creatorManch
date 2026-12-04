import { cn } from "@/lib/utils";

type ProofPillProps = {
  label: string;
  value: string;
  className?: string;
};

export function ProofPill({ label, value, className }: ProofPillProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5",
        className,
      )}
    >
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="font-mono text-xs font-semibold text-cm-indigo">
        {value}
      </span>
    </div>
  );
}
