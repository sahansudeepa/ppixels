import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/PageHero';
import { getServiceBySlug, services } from '@/data/site-data';

type ServiceDetailProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: 'Service not found',
    };
  }

  return {
    title: service.name,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <main>
      <PageHero eyebrow="Service" title={service.name} description={service.summary} />

      <section className="section">
        <div className="container split-grid">
          <article className="panel">
            <h2>Who this page is for</h2>
            <p>{service.audience}</p>
            <h2>What to include later</h2>
            <p>
              Add real pricing guidance, a sample gallery, turnaround details, frequently asked
              questions, and stronger proof for this service line.
            </p>
          </article>
          <article className="panel">
            <h2>Typical deliverables</h2>
            <ul className="feature-list">
              {service.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="button-row">
              <Link href="/contact" className="button button-primary">
                Request a quote
              </Link>
              <Link href="/services" className="button button-secondary">
                Back to services
              </Link>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
