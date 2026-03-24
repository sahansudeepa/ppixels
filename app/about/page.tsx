import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn how Pro Pixel Imagery positions itself as a premium visual media company for property, accommodation, and event clients.',
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About"
        title="A brand-first approach, built for commercial trust"
        description="Pro Pixel Imagery is presented as a premium visual media business for property marketing, short-stay accommodation, events, and immersive media deliverables."
      />

      <section className="section">
        <div className="container content-grid">
          <article className="panel">
            <h2>How the business should feel</h2>
            <p>
              The website is intentionally framed as a company brand instead of a solo portfolio.
              That creates stronger credibility with agencies, hosts, venues, and repeat commercial
              clients.
            </p>
          </article>
          <article className="panel">
            <h2>Core positioning</h2>
            <p>
              Premium visual content for property, accommodation, and event marketing — delivered
              with commercial clarity, polished presentation, and scalable brand structure.
            </p>
          </article>
          <article className="panel">
            <h2>Best next upgrade</h2>
            <p>
              Replace this placeholder copy with your real story, service region, turnaround times,
              and proof points such as testimonials, partner logos, and sample galleries.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
