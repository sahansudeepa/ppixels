import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { serviceAreas } from '@/data/site-data';

export const metadata: Metadata = {
  title: 'Areas We Service',
  description:
    'A placeholder service areas page for local SEO and future suburb or city targeting.',
};

export default function AreasWeServicePage() {
  return (
    <main>
      <PageHero
        eyebrow="Locations"
        title="A foundation for local SEO expansion"
        description="Use this page to show your primary service region now, then add dedicated suburb or city pages later."
      />

      <section className="section">
        <div className="container card-grid card-grid-3">
          {serviceAreas.map((area) => (
            <article key={area.name} className="panel">
              <h2>{area.name}</h2>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
