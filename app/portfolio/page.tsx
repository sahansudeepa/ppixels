import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { PortfolioCard } from '@/components/PortfolioCard';
import { portfolioGroups } from '@/data/site-data';

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'A segmented portfolio structure for real estate, Airbnb, and event work from Pro Pixel Imagery.',
};

export default function PortfolioPage() {
  return (
    <main>
      <PageHero
        eyebrow="Portfolio"
        title="Showcase the work by category, not as one mixed gallery"
        description="This keeps the presentation aligned with buyer intent and makes the site feel more premium and organised."
      />

      <section className="section">
        <div className="container card-grid card-grid-3">
          {portfolioGroups.map((group) => (
            <PortfolioCard key={group.title} group={group} />
          ))}
        </div>
      </section>
    </main>
  );
}
