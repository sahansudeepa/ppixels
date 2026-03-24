import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start a quote request for photography, virtual tours, and floor plans with Pro Pixel Imagery.',
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Start with a simple quote request"
        description="This starter page is ready for a real form integration later. For now, it gives you a professional contact destination instead of a dead link."
      />

      <section className="section">
        <div className="container split-grid">
          <article className="panel">
            <h2>Recommended fields</h2>
            <ul className="feature-list">
              <li>Name and business</li>
              <li>Email and phone</li>
              <li>Property or event location</li>
              <li>Requested services</li>
              <li>Preferred shoot date</li>
              <li>Short project brief</li>
            </ul>
          </article>

          <article className="panel">
            <h2>Temporary contact details</h2>
            <p>Email: hello@propixelimagery.com</p>
            <p>Phone: add your business number here</p>
            <p>Service area: add your city, region, or metro area here</p>
          </article>
        </div>
      </section>
    </main>
  );
}
