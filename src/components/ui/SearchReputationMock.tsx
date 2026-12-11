export function SearchReputationMock() {
  const entries = [
    {
      index: "01",
      source: "Official Executive Domain",
      title: "Verified Leadership Profile & Corporate Biography",
      status: "Owned Authority",
    },
    {
      index: "02",
      source: "Regional Business Press",
      title: "Strategic Feature & Industry Commentary",
      status: "Editorial Credibility",
    },
    {
      index: "03",
      source: "Structured Knowledge Profile",
      title: "Accurate Executive Footprint & Venture Links",
      status: "Search Alignment",
    },
  ];

  return (
    <div className="border border-charcoal bg-navy/70 p-6 sm:p-8">
      <div className="flex items-center justify-between pb-4 mb-6 border-b border-charcoal">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-silver">
          Digital Ecosystem Architecture
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-steel">
          Illustrative
        </span>
      </div>
      <div className="space-y-4">
        {entries.map((entry) => (
          <div
            key={entry.index}
            className="border border-charcoal/80 bg-midnight/80 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
          >
            <div>
              <p className="font-mono text-[11px] text-silver tracking-[0.08em]">
                {entry.index} · {entry.source}
              </p>
              <p className="font-serif text-xl text-ice mt-1">{entry.title}</p>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-platinum border border-charcoal px-2.5 py-1 self-start sm:self-center">
              {entry.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
