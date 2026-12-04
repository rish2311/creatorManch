const dos = [
  "Feature the lehenga’s embroidery",
  "Mention festive discount",
  "Show brand tag within first 3 seconds",
];

const donts = [
  "No competing brands",
  "Avoid dark lighting",
  "Avoid heavy filters that hide detail",
];

export function DosDontsCard() {
  return (
    <section className="rounded-[10px] border border-[#E5E1DC] bg-white p-3 shadow-[0_1px_2px_rgba(29,29,75,0.04)]">
      <h2 className="mb-2 text-[13px] font-bold text-[#1D1D4B]">
        Do&apos;s &amp; Don&apos;ts
      </h2>

      <div className="space-y-2.5">
        <div>
          <p className="mb-1 text-[11px] font-semibold text-[#1D1D4B]">Do&apos;s</p>
          <ul className="space-y-1">
            {dos.map((item) => (
              <li
                key={item}
                className="flex gap-2 text-[11px] leading-snug text-[#4B5563]"
              >
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#9CA3AF]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-1 text-[11px] font-semibold text-[#1D1D4B]">
            Don&apos;ts
          </p>
          <ul className="space-y-1">
            {donts.map((item) => (
              <li
                key={item}
                className="flex gap-2 text-[11px] leading-snug text-[#4B5563]"
              >
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#9CA3AF]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
