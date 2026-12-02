import Hero from '../assets/opt/thanjavur.webp';
import { PageHero } from '../components/ui';
import { SITE } from '../data/site';

export default function PrivacyPolicy() {
  return (
    <>
      <PageHero compact eyebrow={`Legal · ${SITE.name}`} title="Privacy Policy" image={Hero} crumbs={['Privacy Policy']} />
      <section className="py-14 sm:py-20 bg-sand-50">
        <div className="container-x">
          <div className="card p-6 sm:p-10 max-w-3xl prose-site">
            <section>
              <h2>1. Information We Collect</h2>
              <p>We collect information that you provide directly to us when you use {SITE.name} services, such as when you request a quote, book a cab or tour, or contact us. This may include your name, email address, phone number, and pickup/drop details.</p>
            </section>
            <section>
              <h2>2. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul>
                <li>Provide, maintain, and improve our taxi and tour services</li>
                <li>Process your bookings and coordinate chauffeur dispatch</li>
                <li>Send you booking confirmations, updates, and support messages</li>
                <li>Respond to your inquiries and customer service requests</li>
              </ul>
            </section>
            <section>
              <h2>3. Information Sharing</h2>
              <p>We do not share, sell, or rent your personal information to third parties for marketing purposes. We share trip details only with assigned chauffeurs and operational partners required to complete your journey.</p>
            </section>
            <section>
              <h2>4. Security</h2>
              <p>We take reasonable measures to protect your personal information from loss, misuse, and unauthorized access.</p>
            </section>
            <section>
              <h2>5. Contact Us</h2>
              <p>If you have any questions about this Privacy Policy, please contact {SITE.name} at:</p>
              <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
