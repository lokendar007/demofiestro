interface StatItem {
  value: string;
  label: string;
}

interface StatsSectionProps {
  title?: string;
  stats?: StatItem[];
}

const DEFAULT_STATS: StatItem[] = [
  { value: "13+", label: "Years of Excellence" },
  { value: "100%", label: "Tailored Experiences" },
  { value: "100+", label: "Experiential Weddings" },
];

export default function StatsSection({
  title = "Years of Creating Extraordinary Experiences",
  stats = DEFAULT_STATS,
}: StatsSectionProps) {
  const items = stats && stats.length > 0 ? stats : DEFAULT_STATS;

  return (
    <section className="top-bottom-space stats-section ">
      <div className="container py-4">
        <h2 className="stats-title">{title}</h2>

        <div className="row justify-content-center g-2 g-md-4 text-start stats-row">
          {items.map((stat, idx) => (
            <div key={idx} className="col-4 col-md-4 d-flex justify-content-center">
              <div className="stat-item">
                <div className="stat-number-wrapper">
                  <span className="stat-number">{stat.value}</span>
                  <span className="stat-number-bar" aria-hidden="true" />
                </div>
                <span className="stat-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
