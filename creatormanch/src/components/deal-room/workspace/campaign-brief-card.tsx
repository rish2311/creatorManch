import { Paperclip, Pin } from "lucide-react";

export function CampaignBriefCard() {
  return (
    <section className="rounded-lg border border-[#E5E7EB] bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Pin className="size-3.5 text-[#6B7280]" />
          <h2 className="text-[13px] font-bold text-[#111827]">Campaign Brief</h2>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md bg-[#F3F4F6] px-1.5 py-0.5 text-[10px] font-medium text-[#6B7280]">
          <Pin className="size-2.5" />
          Pinned
        </span>
      </div>

      <div className="space-y-2">
        <div>
          <p className="text-[10px] font-medium text-[#9CA3AF]">Campaign Title</p>
          <p className="mt-0.5 text-[13px] font-bold text-[#111827]">
            Festive Launch 2026
          </p>
        </div>
        <div>
          <p className="text-[10px] font-medium text-[#9CA3AF]">Deliverables</p>
          <p className="mt-0.5 text-[12px] font-medium text-[#374151]">
            1 Instagram Reel · Product shipped · Organic + paid usage
          </p>
        </div>
        <p className="text-[11px] leading-snug text-[#6B7280]">
          Create a festive launch reel highlighting product texture, unboxing,
          and a clear hero close-up. Keep energy upbeat and tag the brand within
          the first 3 seconds.
        </p>
        <button
          type="button"
          className="inline-flex h-7 items-center gap-1.5 rounded-full bg-[#F3F4F6] px-2.5 text-[11px] font-medium text-[#4B5563]"
        >
          <Paperclip className="size-3" />
          Attachment preview
        </button>
      </div>
    </section>
  );
}
