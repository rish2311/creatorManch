import Link from "next/link";

import { cn } from "@/lib/utils";

type Opportunity = {
  id: string;
  brand: string;
  title: string;
  deliverable: string;
  budget: string;
  briefLabel: "Key Deliverables" | "Brief";
  brief: string | string[];
  logoBg: string;
  logoText: string;
  href: string;
};

const opportunities: Opportunity[] = [
  {
    id: "bunaai",
    brand: "Bunaai",
    title: "Bunaai Festive Collection",
    deliverable: "Video + Story",
    budget: "₹45,000 - ₹60,000",
    briefLabel: "Key Deliverables",
    brief: [
      "1 Instagram Reel featuring lehenga",
      "3 Stories with swipe-up",
      "Organic + paid usage (3 months)",
    ],
    logoBg: "#8B5E3C",
    logoText: "Ethnic Wear",
    href: "/creator/opportunities",
  },
  {
    id: "minimalist",
    brand: "Minimalist",
    title: "Minimalist Skincare UGC",
    deliverable: "UGC Video",
    budget: "₹20,000 - ₹35,000",
    briefLabel: "Brief",
    brief:
      "Authentic skincare routine UGC highlighting serum texture, morning routine, and before/after glow.",
    logoBg: "#D4D4D8",
    logoText: "Skincare",
    href: "/creator/opportunities",
  },
  {
    id: "good-bowl",
    brand: "The Good Bowl",
    title: "The Good Bowl Restaurant",
    deliverable: "Reel + Stories",
    budget: "₹15,000 - ₹25,000",
    briefLabel: "Brief",
    brief:
      "Food reel covering signature bowls, ambience shots, and a tasting reaction for Bengaluru audience.",
    logoBg: "#5C3A21",
    logoText: "The Good Bowl",
    href: "/creator/opportunities",
  },
];

export function OpportunityCards() {
  return (
    <section className="min-w-0">
      <h2 className="mb-2 text-[14px] font-bold text-cm-indigo">
        Recommended Opportunities
      </h2>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {opportunities.map((opp) => (
          <article
            key={opp.id}
            className="flex flex-col rounded-xl border border-[#E8E7EF] bg-white p-3 shadow-[0_1px_3px_rgba(27,30,54,0.05)]"
          >
            <div className="mb-2 flex items-start gap-2.5">
              <div
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-full text-center text-[7px] leading-tight font-semibold text-white",
                )}
                style={{ backgroundColor: opp.logoBg }}
              >
                <span
                  className={cn(
                    "px-1",
                    opp.logoBg === "#D4D4D8" && "text-[#3F3F46]",
                  )}
                >
                  {opp.logoText}
                </span>
              </div>
              <div className="min-w-0 pt-0.5">
                <h3 className="line-clamp-2 text-[12px] leading-snug font-bold text-cm-indigo">
                  {opp.title}
                </h3>
                <p className="mt-0.5 text-[11px] text-[#6B7280]">
                  {opp.deliverable}
                </p>
              </div>
            </div>

            <div className="mb-2">
              <p className="text-[10px] font-medium text-[#9CA3AF]">Budget</p>
              <p className="mt-0.5 text-[12px] font-semibold text-cm-indigo">
                {opp.budget}
              </p>
            </div>

            <div className="mb-2.5 min-h-[56px] flex-1">
              <p className="text-[10px] font-medium text-[#9CA3AF]">
                {opp.briefLabel}
              </p>
              {Array.isArray(opp.brief) ? (
                <ul className="mt-1 space-y-0.5">
                  {opp.brief.map((item) => (
                    <li
                      key={item}
                      className="flex gap-1.5 text-[10px] leading-snug text-[#4B5563]"
                    >
                      <span className="mt-1 size-1 shrink-0 rounded-full bg-[#9CA3AF]" />
                      <span className="line-clamp-1">{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1 line-clamp-3 text-[10px] leading-snug text-[#4B5563]">
                  {opp.brief}
                </p>
              )}
            </div>

            <Link
              href={opp.href}
              className="mt-auto flex h-8 w-full items-center justify-center rounded-lg bg-[#2D3394] text-[12px] font-semibold text-white transition-colors hover:bg-[#252a7a]"
            >
              View Brief
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
