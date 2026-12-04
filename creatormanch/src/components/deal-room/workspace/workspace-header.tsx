import Image from "next/image";
import { Copy, MoreHorizontal, Share } from "lucide-react";

const members = [
  { type: "photo" as const, src: "/avatar-ananya.jpg" },
  { type: "initials" as const, label: "BR", bg: "#0D9488" },
  { type: "initials" as const, label: "SK", bg: "#64748B" },
];

export function WorkspaceHeader() {
  return (
    <header className="border-b border-[#E5E7EB] bg-white">
      {/* Row 1: brand + share actions */}
      <div className="flex items-center justify-between gap-3 px-4 py-2 sm:px-5">
        <p className="text-[14px] font-semibold tracking-tight text-[#111827]">
          CreatorManch
        </p>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className="flex size-8 items-center justify-center rounded-md border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F9FAFB]"
            aria-label="Duplicate"
          >
            <Copy className="size-3.5" />
          </button>
          <button
            type="button"
            className="flex size-8 items-center justify-center rounded-md border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F9FAFB]"
            aria-label="More actions"
          >
            <MoreHorizontal className="size-3.5" />
          </button>
          <button
            type="button"
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#111827] px-2.5 text-[12px] font-semibold text-white"
          >
            <Share className="size-3.5" strokeWidth={2.25} />
            Share
          </button>
        </div>
      </div>

      {/* Row 2: page title + collab members */}
      <div className="flex items-center justify-between gap-3 border-t border-[#E5E7EB] bg-white px-4 py-1.5 sm:px-5">
        <h1 className="text-[17px] font-bold tracking-tight text-[#111827]">
          Deal Room
        </h1>
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-[#6B7280]">
            Collab workspace members:
          </span>
          <div className="flex -space-x-1.5">
            {members.map((member, i) => (
              <div
                key={i}
                className="relative flex size-7 items-center justify-center overflow-hidden rounded-full text-[9px] font-bold text-white ring-2 ring-white"
                style={
                  member.type === "initials"
                    ? { backgroundColor: member.bg }
                    : { backgroundColor: "#F97316" }
                }
              >
                {member.type === "photo" ? (
                  <Image
                    src={member.src}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="28px"
                  />
                ) : (
                  member.label
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
