import Hero from '../assets/opt/kanyakumari.webp';
import { PageHero } from '../components/ui';
import { SITE } from '../data/site';

export default function TermsAndConditions() {
  return (
    <>
      <PageHero compact eyebrow={`Legal · ${SITE.name}`} title="Terms & Conditions" image={Hero} crumbs={['Terms & Conditions']} />
      <section className="py-14 sm:py-20 bg-sand-50">
        <div className="container-x">
          <div className="card p-6 sm:p-10 max-w-3xl prose-site">
            <section>
              <h2>1. Agreement to Terms</h2>
              <p>By accessing or using {SITE.name} services, you agree to be bound by these Terms and Conditions.</p>
            </section>
            <section>
              <h2>2. Bookings and Payments</h2>
              <p>All bookings are subject to vehicle availability. Fares are confirmed before trip departure based on vehicle class, distance, and duration. Toll, parking, state permit, and driver bata charges are communicated transparently in your quote.</p>
            </section>
            <section>
              <h2>3. Cancellations and Modifications</h2>
              <p>Please inform our 24/7 dispatch desk as early as possible for schedule changes or cancellations. We reserve the right to adjust routes due to weather, road closures, or local safety advisories.</p>
            </section>
            <section>
              <h2>4. Customer Responsibilities</h2>
              <p>Customers are responsible for providing accurate pickup locations, dates, and passenger counts during booking. Please check the vehicle before alighting; {SITE.name} is not liable for personal belongings left unattended.</p>
            </section>
            <section>
              <h2>5. Contact Us</h2>
              <p>If you have any questions about these Terms, please contact {SITE.name} at:</p>
              <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
