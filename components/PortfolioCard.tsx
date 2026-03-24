import type { PortfolioGroup } from '@/data/site-data';

export function PortfolioCard({ group }: { group: PortfolioGroup }) {
  return (
    <article className="portfolio-card">
      <h3>{group.title}</h3>
      <p>{group.description}</p>
      <span className="portfolio-meta">{group.meta}</span>
    </article>
  );
}
