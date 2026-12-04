import Link from "next/link";

type ProfileCompletionProps = {
  percent: number;
  isPublished?: boolean;
  username?: string;
};

export function ProfileCompletion({
  percent,
  isPublished = false,
  username,
}: ProfileCompletionProps) {
  const clampedPercent = Math.max(0, Math.min(100, percent));
  const size = 48;
  const stroke = 4.5;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clampedPercent / 100);

  const ctaHref =
    clampedPercent === 100 && isPublished && username
      ? `/${username}`
      : "/media-kit";
  const ctaLabel =
    clampedPercent === 100
      ? isPublished
        ? "View Media Kit"
        : "Publish Kit"
      : "Complete Now";

  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-[#E8E7EF] bg-white px-2.5 py-1.5 shadow-[0_1px_3px_rgba(27,30,54,0.05)]">
      <div className="relative size-12 shrink-0">
        <svg width={size} height={size} className="-rotate-90" aria-hidden>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#F1EFE9"
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#F26A36"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
          <span className="text-[12px] font-bold text-cm-indigo">
            {clampedPercent}%
          </span>
          <span className="mt-0.5 text-[7px] font-medium text-[#9CA3AF]">
            Complete
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-[11px] font-semibold text-cm-indigo">
          Profile Completion
        </p>
        <Link
          href={ctaHref}
          className="inline-flex h-6 items-center justify-center rounded-md bg-gradient-to-r from-[#F26A36] to-[#E84B2F] px-2.5 text-[10px] font-semibold text-white transition-colors hover:from-[#e05d2c] hover:to-[#d44328]"
        >
          {ctaLabel}
        </Link>
      </div>
    </div>
  );
}
