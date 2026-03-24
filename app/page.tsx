import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { PortfolioCard } from '@/components/PortfolioCard';
import { SectionHeading } from '@/components/SectionHeading';
import { ServiceCard } from '@/components/ServiceCard';
import { faqs, portfolioGroups, processSteps, services, stats } from '@/data/site-data';

export default function HomePage() {
  return (
    <main>
      <Hero />

      <section className="section section-tight">
        <div className="container stats-grid">
          {stats.map((item) => (
            <div key={item.label} className="stat-card">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Services"
            title="Built for property, accommodation, and event marketing"
            description="Each service is positioned as its own conversion path, so visitors quickly find what they need and search engines understand exactly what the business offers."
          />
          <div className="card-grid card-grid-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionHeading
            eyebrow="Featured work"
            title="A portfolio structure that feels commercial, not hobbyist"
            description="Keep the website segmented by outcome and client type instead of mixing every image into one giant gallery."
            light
          />
          <div className="card-grid card-grid-3">
            {portfolioGroups.map((group) => (
              <PortfolioCard key={group.title} group={group} />
            ))}
          </div>
          <div className="center-actions">
            <Link href="/portfolio" className="button button-secondary">
              View portfolio structure
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-grid">
          <div>
            <SectionHeading
              eyebrow="Why Pro Pixel Imagery"
              title="Position the brand as a premium media company"
              description="The website should look like a studio that can scale, not a one-person portfolio. That builds trust with agencies, hosts, venues, and commercial clients."
            />
          </div>
          <div className="bullet-panels">
            <article className="panel">
              <h3>Commercial-first messaging</h3>
              <p>
                Focus the copy on outcomes: stronger listings, better first impressions,
                faster enquiries, and polished brand presentation.
              </p>
            </article>
            <article className="panel">
              <h3>Service-led architecture</h3>
              <p>
                Give each service its own page so real estate, Airbnb, events, tours, and
                floor plans all have targeted messaging and SEO value.
              </p>
            </article>
            <article className="panel">
              <h3>Built to scale later</h3>
              <p>
                A company brand lets you add shooters, editors, subcontractors, or new service
                areas later without changing your market position.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-accent">
        <div className="container">
          <SectionHeading
            eyebrow="How it works"
            title="Simple booking flow, premium delivery"
            description="The site should remove friction and make the process feel organised from the first click."
          />
          <div className="process-grid">
            {processSteps.map((step, index) => (
              <article key={step.title} className="process-card">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-grid">
          <div>
            <SectionHeading
              eyebrow="Launch structure"
              title="The pages worth launching first"
              description="These are the high-intent pages that make the biggest difference for local search and enquiries."
            />
          </div>
          <div className="panel seo-list">
            <ul>
              <li>Home</li>
              <li>About</li>
              <li>Services hub</li>
              <li>Real Estate Photography</li>
              <li>Airbnb Photography</li>
              <li>Event Photography</li>
              <li>3D Virtual Tours</li>
              <li>Floor Plans</li>
              <li>Portfolio</li>
              <li>Areas We Service</li>
              <li>FAQ</li>
              <li>Contact / Book Now</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionHeading
            eyebrow="FAQs"
            title="Answer commercial buying questions early"
            description="Good FAQ content helps conversion and gives you extra keyword coverage without sounding spammy."
            light
          />
          <div className="faq-list">
            {faqs.map((faq) => (
              <details key={faq.question} className="faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container cta-card">
          <div>
            <p className="eyebrow">Ready to launch</p>
            <h2>Now connect the code to your brand assets</h2>
            <p>
              This version is fully deploy-ready for Vercel. The next stage is replacing the
              placeholder brand mark and content blocks with your actual logo, photography,
              service areas, and contact details.
            </p>
          </div>
          <div className="cta-actions">
            <Link href="/contact" className="button button-primary">
              Start the build
            </Link>
            <Link href="/services" className="button button-secondary">
              Review all services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
