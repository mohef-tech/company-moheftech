type PortfolioItem = {
  id: string;
  title: string;
  solutionType: string;
  shortDescription: string;
};

function PortfolioObjectArt({
  variant,
  solutionType,
}: {
  variant: number;
  solutionType: string;
}) {
  const mode = variant % 4;

  if (mode === 0) {
    return (
      <div className="bento-stage bento-stage-blue" aria-hidden="true">
        <svg viewBox="0 0 360 170" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect
            x="44"
            y="24"
            width="172"
            height="42"
            rx="12"
            transform="rotate(-4 44 24)"
            fill="#0B162C"
            stroke="#3B82F6"
            strokeWidth="1.5"
          />
          <circle cx="66" cy="44" r="8" fill="rgba(59,130,246,0.25)" />
          <rect x="82" y="38" width="94" height="7" rx="3.5" fill="#EEF1F6" />
          <rect x="82" y="49" width="56" height="5" rx="2.5" fill="#98A4B8" />

          <rect
            x="136"
            y="62"
            width="184"
            height="44"
            rx="12"
            transform="rotate(2 136 62)"
            fill="#132444"
            stroke="#60A5FA"
            strokeWidth="1.5"
          />
          <circle cx="158" cy="84" r="9" fill="rgba(96,165,250,0.25)" />
          <rect x="176" y="77" width="108" height="8" rx="4" fill="#FFFFFF" />
          <rect x="176" y="90" width="72" height="5" rx="2.5" fill="#93C5FD" />

          <rect
            x="68"
            y="108"
            width="166"
            height="40"
            rx="12"
            transform="rotate(-1.5 68 108)"
            fill="#0B162C"
            stroke="#4ADE80"
            strokeWidth="1.5"
          />
          <circle cx="90" cy="127" r="7" fill="rgba(74,222,128,0.22)" />
          <rect x="106" y="121" width="90" height="7" rx="3.5" fill="#EEF1F6" />
          <rect x="106" y="132" width="52" height="5" rx="2.5" fill="#86EFAC" />
        </svg>
      </div>
    );
  }

  if (mode === 1) {
    return (
      <div className="bento-stage bento-stage-slate" aria-hidden="true">
        <svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect
            x="48"
            y="16"
            width="184"
            height="154"
            rx="14"
            fill="#0B162C"
            stroke="rgba(96,165,250,0.35)"
          />
          <rect x="64" y="32" width="68" height="10" rx="4" fill="#60A5FA" />
          <rect x="64" y="48" width="110" height="6" rx="3" fill="#475569" />

          <rect x="64" y="66" width="152" height="28" rx="6" fill="#132444" />
          <rect x="74" y="76" width="64" height="8" rx="3" fill="#EEF1F6" />
          <rect x="166" y="76" width="38" height="8" rx="3" fill="#4ADE80" />

          <rect x="64" y="102" width="152" height="28" rx="6" fill="#132444" />
          <rect x="74" y="112" width="80" height="8" rx="3" fill="#EEF1F6" />
          <rect x="166" y="112" width="38" height="8" rx="3" fill="#60A5FA" />

          <rect x="64" y="138" width="152" height="22" rx="6" fill="#1A315B" />
          <rect x="74" y="146" width="52" height="6" rx="3" fill="#93C5FD" />
        </svg>
      </div>
    );
  }

  if (mode === 2) {
    return (
      <div className="bento-stage bento-stage-teal" aria-hidden="true">
        <svg viewBox="0 0 280 170" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="38" y="28" width="204" height="24" rx="7" fill="#0B162C" stroke="rgba(238,241,246,0.16)" />
          <circle cx="52" cy="40" r="4" fill="#60A5FA" />
          <rect x="66" y="37" width="116" height="6" rx="3" fill="#CBD5E1" />
          <rect x="208" y="36" width="22" height="8" rx="4" fill="#2563EB" />

          <rect x="38" y="60" width="204" height="24" rx="7" fill="#132444" stroke="rgba(96,165,250,0.35)" />
          <circle cx="52" cy="72" r="4" fill="#4ADE80" />
          <rect x="66" y="69" width="96" height="6" rx="3" fill="#EEF1F6" />
          <rect x="208" y="68" width="22" height="8" rx="4" fill="#4ADE80" />

          <rect x="38" y="92" width="204" height="24" rx="7" fill="#0B162C" stroke="rgba(238,241,246,0.16)" />
          <circle cx="52" cy="104" r="4" fill="#93C5FD" />
          <rect x="66" y="101" width="128" height="6" rx="3" fill="#CBD5E1" />
          <rect x="208" y="100" width="22" height="8" rx="4" fill="#3B82F6" />

          <rect x="38" y="124" width="204" height="24" rx="7" fill="#0B162C" stroke="rgba(238,241,246,0.12)" />
          <circle cx="52" cy="136" r="4" fill="#64748B" />
          <rect x="66" y="133" width="84" height="6" rx="3" fill="#98A4B8" />
        </svg>
      </div>
    );
  }

  return (
    <div className="bento-stage bento-stage-indigo" aria-hidden="true">
      <svg viewBox="0 0 360 170" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect
          x="130"
          y="20"
          width="196"
          height="130"
          rx="12"
          fill="#0B162C"
          stroke="rgba(96,165,250,0.35)"
        />
        <rect x="146" y="34" width="76" height="8" rx="4" fill="#60A5FA" />
        <rect x="146" y="52" width="164" height="44" rx="8" fill="#132444" />
        <rect x="158" y="64" width="90" height="7" rx="3.5" fill="#EEF1F6" />
        <rect x="158" y="77" width="60" height="5" rx="2.5" fill="#98A4B8" />
        <rect x="146" y="106" width="78" height="28" rx="6" fill="#1A315B" />
        <rect x="232" y="106" width="78" height="28" rx="6" fill="#2563EB" />

        <rect
          x="34"
          y="38"
          width="128"
          height="68"
          rx="10"
          transform="rotate(-3 34 38)"
          fill="#16294A"
          stroke="#60A5FA"
          strokeWidth="1.5"
        />
        <text x="48" y="62" fill="#93C5FD" fontSize="10" fontWeight="600">
          {solutionType.slice(0, 16)}
        </text>
        <rect x="48" y="72" width="86" height="7" rx="3.5" fill="#EEF1F6" />
        <rect x="48" y="85" width="54" height="6" rx="3" fill="#4ADE80" />
      </svg>
    </div>
  );
}

function getBentoSpanClass(index: number, total: number): string {
  // Jika item terakhir berdiri sendiri di baris baru pada jumlah ganjil, lebarkan penuh
  if (total % 2 === 1 && index === total - 1) {
    return "bento-span-12";
  }

  const pairIndex = Math.floor(index / 2);
  const isFirstInPair = index % 2 === 0;

  // Baris genap: 7 + 5 | Baris ganjil: 5 + 7
  if (pairIndex % 2 === 0) {
    return isFirstInPair ? "bento-span-7" : "bento-span-5";
  }
  return isFirstInPair ? "bento-span-5" : "bento-span-7";
}

export function PortfolioBento({ items }: { items: PortfolioItem[] }) {
  return (
    <div className="portfolio-bento-grid">
      {items.map((item, idx) => (
        <article
          key={item.id}
          className={`portfolio-bento-card ${getBentoSpanClass(idx, items.length)}`}
        >
          <PortfolioObjectArt variant={idx} solutionType={item.solutionType} />

          <div className="portfolio-bento-body">
            <span className="portfolio-bento-kicker">{item.solutionType}</span>
            <h3 className="portfolio-bento-title">{item.title}</h3>
            <p className="portfolio-bento-desc">{item.shortDescription}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
