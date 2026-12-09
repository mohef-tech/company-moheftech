type PortfolioItem = {
  id: string;
  title: string;
  solutionType: string;
  shortDescription: string;
};

export function PortfolioBento({ items }: { items: PortfolioItem[] }) {
  return (
    <ul className="case-list">
      {items.map((item) => (
        <li key={item.id} className="case-row">
          <div className="case-row-meta">
            <span className="case-row-type">{item.solutionType}</span>
          </div>

          <div className="case-row-main">
            <h3 className="case-row-title">{item.title}</h3>
            <p className="case-row-desc">{item.shortDescription}</p>
          </div>

          <div className="case-row-action">
            <a href="#kontak" className="case-study-link">
              Diskusikan kebutuhan serupa
              <svg
                aria-hidden="true"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.75}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
