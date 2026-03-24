import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { ServiceCard } from '@/components/ServiceCard';
import { services } from '@/data/site-data';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore real estate photography, Airbnb photography, event coverage, 3D virtual tours, and floor plans from Pro Pixel Imagery.',
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Services"
        title="Service pages built for clarity and search intent"
        description="Each offer has its own page so visitors and search engines both understand the exact service mix available."
      />

      <section className="section">
        <div className="container card-grid card-grid-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>
    </main>
  );
}
