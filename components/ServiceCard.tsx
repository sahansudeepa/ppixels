import Link from 'next/link';
import type { Service } from '@/data/site-data';

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="service-card">
      <span>Service</span>
      <h3>{service.name}</h3>
      <p>{service.summary}</p>
      <Link href={`/services/${service.slug}`} className="service-link">
        View service page →
      </Link>
    </article>
  );
}
