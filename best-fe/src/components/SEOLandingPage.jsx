import { Link } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle2, ChevronDown, ArrowRight, Car, ShieldCheck, Compass, Sparkles } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { POPULAR_ROUTES, SITE } from '../data/site';
import { CtaBand, PageHero, Reveal } from './ui';

const TRUST = [
  `Office at Anuppanadi, Madurai — operating since ${SITE.since}`,
  'Drivers experienced on highways, night drives and ghat roads',
  'Clean AC sedans, Innova Crysta & Tempo Travellers',
  'Transparent billing with fare confirmed before departure',
  '24/7 reservation desk, including Madurai Airport (IXM)',
];

const FLEET_PRESETS = [
  {
    name: 'Sedan (Swift Dzire / Etios)',
    capacity: '4 Passengers + 1 Driver',
    luggage: '2-3 Medium Bags',
    ideal: 'Airport drops, solo, couple, or small family trips',
    vehicleType: 'Sedan'
  },
  {
    name: 'Toyota Innova Crysta',
    capacity: '6 to 7 Passengers + 1 Driver',
    luggage: '4-5 Large Bags',
    ideal: 'Family vacations, outstation tours, ghat road comfort',
    vehicleType: 'Innova Crysta'
  },
  {
    name: 'Tempo Traveller / Force Urbania',
    capacity: '12, 14, 18 or 20 Seater',
    luggage: 'Large Luggage Boot',
    ideal: 'Pilgrimage groups, corporate tours, wedding events',
    vehicleType: 'Tempo Traveller'
  }
];

const SEOLandingPage = ({
  title,
  heroSubtitle,
  heroBg,
  sections,
  faqs,
  bookingPreset,
  canonicalPath,
  routeMeta
}) => {
  const { openBooking } = useBooking();
  const pageUrl = `https://www.maduraibesttaxitravels.in${canonicalPath || ''}`;

  return (
    <>
      {faqs && faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.q,
                acceptedAnswer: { '@type': 'Answer', text: faq.a },
              })),
            })
          }}
        />
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.maduraibesttaxitravels.in/' },
              { '@type': 'ListItem', position: 2, name: title, item: pageUrl }
            ]
          })
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'TaxiService',
            name: title,
            url: pageUrl,
            provider: {
              '@type': 'TravelAgency',
              name: SITE.name,
              telephone: SITE.phoneDisplay,
              email: SITE.email,
              url: 'https://www.maduraibesttaxitravels.in/',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '4/55A, Sivagnanam Street, Anuppanadi Cross Road, Chinthamani, Madurai South, Anuppanady',
                addressLocality: 'Madurai',
                addressRegion: 'Tamil Nadu',
                postalCode: '625009',
                addressCountry: 'IN'
              }
            },
            areaServed: [
              { '@type': 'City', name: 'Madurai' },
              { '@type': 'AdministrativeArea', name: 'Tamil Nadu' }
            ],
            description: heroSubtitle
          })
        }}
      />

      <PageHero eyebrow={SITE.name} title={title} intro={heroSubtitle} image={heroBg} crumbs={[title]}>
        <div className="flex flex-wrap gap-3 mt-8">
          <button type="button" onClick={() => openBooking(bookingPreset)} className="btn btn-primary shadow-lg">
            Book Online <ArrowRight className="w-4 h-4" />
          </button>
          <a href={SITE.phoneHref} className="btn btn-ghost-light">
            <Phone className="w-4 h-4 text-gold-400" /> Call {SITE.phoneDisplay}
          </a>
          <a href={SITE.whatsappHref} target="_blank" rel="noreferrer" className="btn btn-whatsapp">
            <MessageCircle className="w-4 h-4" /> WhatsApp Booking
          </a>
        </div>
      </PageHero>

      {routeMeta && (
        <section className="bg-ink-950 text-white border-b border-white/10 py-6">
          <div className="container-x grid grid-cols-2 md:grid-cols-4 gap-4">
            {routeMeta.distance && (
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <span className="font-mono text-[10px] uppercase tracking-widest text-gold-400 font-bold block mb-1">Total Distance</span>
                <span className="font-display text-lg sm:text-xl font-bold">{routeMeta.distance}</span>
              </div>
            )}
            {routeMeta.duration && (
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <span className="font-mono text-[10px] uppercase tracking-widest text-gold-400 font-bold block mb-1">Travel Time</span>
                <span className="font-display text-lg sm:text-xl font-bold">{routeMeta.duration}</span>
              </div>
            )}
            {routeMeta.bestRoute && (
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <span className="font-mono text-[10px] uppercase tracking-widest text-gold-400 font-bold block mb-1">Recommended Highway</span>
                <span className="font-display text-lg sm:text-xl font-bold">{routeMeta.bestRoute}</span>
              </div>
            )}
            {routeMeta.vehicleOptions && (
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <span className="font-mono text-[10px] uppercase tracking-widest text-gold-400 font-bold block mb-1">Available Fleet</span>
                <span className="font-display text-lg sm:text-xl font-bold">{routeMeta.vehicleOptions}</span>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="py-14 sm:py-20 bg-sand-50">
        <div className="container-x grid lg:grid-cols-[1fr_360px] gap-10 lg:gap-14 items-start">
          <article className="space-y-8">
            {sections.map((section, idx) => (
              <Reveal key={idx} className="card p-6 sm:p-9">
                <h2 className="h-display text-2xl sm:text-3xl text-ink-950 mb-4">{section.heading}</h2>
                <div className="prose-site" dangerouslySetInnerHTML={{ __html: section.content }} />
              </Reveal>
            ))}

            <div className="card p-6 sm:p-9">
              <p className="eyebrow">Fleet Options</p>
              <h2 className="h-display text-2xl sm:text-3xl text-ink-950 mt-2 mb-2">Choose Your Preferred Cab</h2>
              <p className="text-sm text-ink-600 mb-6">All vehicles are sanitized, air-conditioned, and driven by background-verified chauffeurs.</p>

              <div className="grid gap-4 sm:grid-cols-3">
                {FLEET_PRESETS.map((v, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-sand-50 border border-sand-200 flex flex-col justify-between hover:border-forest-600 transition-colors">
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-forest-700 text-gold-300 flex items-center justify-center mb-3">
                        <Car className="w-5 h-5" />
                      </div>
                      <h3 className="font-display font-bold text-ink-950 text-base leading-snug">{v.name}</h3>
                      <p className="font-mono text-[11px] text-forest-700 font-bold mt-1">{v.capacity}</p>
                      <p className="text-xs text-ink-600 mt-2">{v.ideal}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openBooking({ ...bookingPreset, vehicle: v.vehicleType })}
                      className="mt-4 btn btn-dark !min-h-9 !text-xs w-full"
                    >
                      Book {v.vehicleType}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {faqs && faqs.length > 0 && (
              <div className="card p-6 sm:p-9">
                <p className="eyebrow">FAQs</p>
                <h2 className="h-display text-2xl sm:text-3xl text-ink-950 mt-2 mb-6">Frequently Asked Questions</h2>
                <div className="space-y-3">
                  {faqs.map((faq, idx) => (
                    <details key={idx} className="group p-4 rounded-xl bg-sand-50 border border-sand-200 open:border-forest-600">
                      <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display font-bold text-ink-950 [&::-webkit-details-marker]:hidden">
                        {faq.q}
                        <ChevronDown className="w-5 h-5 text-gold-600 transition-transform group-open:rotate-180 shrink-0" aria-hidden />
                      </summary>
                      <p className="mt-3 text-sm text-ink-700 leading-relaxed">{faq.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </article>

          <aside className="lg:sticky lg:top-28 space-y-6">
            <div className="rounded-3xl bg-ink-950 text-white p-6 sm:p-7 border border-white/10 shadow-[var(--shadow-panel)]">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-gold-400">24/7 Dispatch</p>
              <h3 className="h-display text-2xl mt-1">Instant Cab Enquiry</h3>
              <p className="text-ink-300 text-sm mt-2">Transparent rates with zero surprise surge.</p>
              <button type="button" onClick={() => openBooking(bookingPreset)} className="btn btn-primary w-full mt-5">
                Book This Cab <ArrowRight className="w-4 h-4" />
              </button>
              <a href={SITE.whatsappHref} target="_blank" rel="noreferrer" className="btn btn-whatsapp w-full mt-2.5">
                <MessageCircle className="w-4 h-4" /> WhatsApp Enquiry
              </a>
              <a href={SITE.phoneHref} className="btn btn-ghost-light w-full mt-2.5">
                <Phone className="w-4 h-4 text-gold-400" /> Call {SITE.phoneDisplay}
              </a>
            </div>

            <div className="card p-6">
              <h3 className="font-display font-bold text-ink-950 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-forest-700" /> Why {SITE.name}
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {TRUST.map((t) => (
                  <li key={t} className="flex gap-2.5 text-ink-700">
                    <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <nav className="card p-6" aria-label="Related taxi routes">
              <h3 className="font-display font-bold text-ink-950 flex items-center gap-2">
                <Compass className="w-5 h-5 text-gold-600" /> Popular Taxi Routes
              </h3>
              <ul className="mt-3 space-y-1">
                {POPULAR_ROUTES.slice(0, 10).map((r) => (
                  <li key={r.path}>
                    <Link to={r.path} className="flex items-center justify-between py-2 border-b border-sand-100 text-sm text-ink-700 hover:text-forest-700">
                      <span>{r.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-gold-600" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-2">
                <Link to="/blog" className="text-xs font-bold text-forest-700 hover:underline flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-gold-500" /> Browse South India Travel Guides &rarr;
                </Link>
              </div>
            </nav>
          </aside>
        </div>
      </section>

      <CtaBand preset={bookingPreset} />
    </>
  );
};

export default SEOLandingPage;
