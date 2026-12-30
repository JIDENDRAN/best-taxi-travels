import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, Headphones, ShieldCheck, Sparkles,
  ReceiptText, Star, CheckCircle2, MapPin, Navigation
} from 'lucide-react';
import MeenakshiImg from '../assets/opt/meenakshi.webp';
import RameswaramImg from '../assets/opt/rameswaram.webp';
import {
  DESTINATIONS, POPULAR_ROUTES, SERVICE_PILLARS, SITE, whatsappLink,
  MADURAI_LOCAL_AREAS, LOCAL_COMMON_SEARCHES
} from '../data/site';
import { useCars, usePackages } from '../hooks/useCatalog';
import { fetchGoogleReviews } from '../utils/googleReviewsService';
import { PackageCard, VehicleCard } from '../components/cards';
import { ArrowLink, CtaBand, Reveal, SectionHeading, Skeleton } from '../components/ui';

const PILLAR_ICONS = { clock: Headphones, steering: ShieldCheck, sparkle: Sparkles, receipt: ReceiptText };

const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

const formatDate = (iso) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
};

/* ── Horizontal Floating Search Pill Bar (matches reference) ─── */
function HeroSearchBar() {
  const [q, setQ] = useState({ fromLocation: 'Madurai', toLocation: 'Rameswaram', date: '' });
  const set = (k) => (e) => setQ((s) => ({ ...s, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const lines = [
      '*New Cab Booking Request*',
      '',
      `*Pickup:* ${q.fromLocation || 'Madurai'}`,
      ...(q.toLocation ? [`*Destination:* ${q.toLocation}`] : []),
      ...(q.date ? [`*Date:* ${formatDate(q.date)}`] : []),
      '',
      `Booked via ${SITE.name} website.`,
      'Please confirm availability and share fare quote.',
    ];
    const url = whatsappLink(lines.join('\n'));
    const win = window.open(url, '_blank');
    if (!win || win.closed || typeof win.closed === 'undefined') {
      window.location.href = url;
    }
  };

  return (
    <form
      onSubmit={submit}
      className="mt-8 bg-white rounded-2xl p-2.5 shadow-[var(--shadow-panel)] border border-sand-200 grid sm:grid-cols-[1fr_1fr_1fr_auto] gap-2 items-center"
      aria-label="Search cabs"
    >
      <div className="px-3.5 py-2 sm:border-r border-sand-200">
        <label htmlFor="hero-from" className="block text-[10px] font-bold uppercase tracking-[0.14em] text-ink-500">
          Pickup
        </label>
        <input
          id="hero-from"
          value={q.fromLocation}
          onChange={set('fromLocation')}
          placeholder="Madurai"
          className="w-full bg-transparent outline-none font-semibold text-sm sm:text-base text-ink-950 placeholder:text-ink-400 mt-0.5"
        />
      </div>

      <div className="px-3.5 py-2 sm:border-r border-sand-200">
        <label htmlFor="hero-to" className="block text-[10px] font-bold uppercase tracking-[0.14em] text-ink-500">
          Destination
        </label>
        <input
          id="hero-to"
          value={q.toLocation}
          onChange={set('toLocation')}
          placeholder="Rameswaram"
          className="w-full bg-transparent outline-none font-semibold text-sm sm:text-base text-ink-950 placeholder:text-ink-400 mt-0.5"
        />
      </div>

      <div className="px-3.5 py-2">
        <label htmlFor="hero-date" className="block text-[10px] font-bold uppercase tracking-[0.14em] text-ink-500">
          Date
        </label>
        <input
          id="hero-date"
          type="date"
          min={todayISO()}
          value={q.date}
          onChange={set('date')}
          className="w-full bg-transparent outline-none font-semibold text-sm text-ink-950 mt-0.5"
        />
      </div>

      <button type="submit" className="btn btn-dark !rounded-xl !min-h-12 !px-6 font-bold text-sm">
        Search Cabs <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}

/* ── Customer Reviews (text-only verified cards, no client photos) ── */
const FEATURED_REVIEWS = [
  {
    name: 'Rajesh Kannan & Family',
    location: 'Coimbatore',
    text: 'Perfect family tour to Rameswaram & Madurai! Exceptionally clean vehicle & safe driving. Driver arrived 10 mins early and was very courteous throughout.',
    rating: 5,
    tag: 'Madurai to Rameswaram',
  },
  {
    name: 'Abhishek & Family',
    location: 'Bangalore',
    text: 'Amazing 5-day South India trip! Punctual driver, great routes, and super comfortable ride in Innova Crysta. Zero hidden charges or surge pricing.',
    rating: 5,
    tag: '5-Day South India Tour',
  },
  {
    name: 'Sunita Deshmukh',
    location: 'Pune',
    text: 'Super comfortable Innova Crysta. As solo women travelers, we felt extremely safe and well cared for. Chauffeur knew all ghat roads and safe halt points.',
    rating: 5,
    tag: 'Madurai to Kodaikanal',
  },
  {
    name: 'Dr. Sandeep Sen & Group',
    location: 'Kolkata',
    text: 'Excellent service! Large vehicle accommodated all our luggage easily, and friendly driver guided us through Madurai Meenakshi temple darshan smoothly.',
    rating: 5,
    tag: 'Madurai Temple Circuit',
  },
  {
    name: 'Aarthi & Friends',
    location: 'Chennai',
    text: 'Perfect sunset tour to Dhanushkodi! Safe driving, polite chauffeur, and clean AC car. Transparent per-km billing exactly as committed.',
    rating: 5,
    tag: 'Rameswaram & Dhanushkodi',
  },
  {
    name: 'Rakesh Balakrishnan',
    location: 'Bangalore',
    text: 'Punctual airport pickup at IXM and smooth drop to Munnar hills. Chauffeur had ghat section certification and drove very gently. Highly recommended!',
    rating: 5,
    tag: 'Madurai to Munnar',
  },
];

function ReviewsGrid() {
  const [reviews, setReviews] = useState(FEATURED_REVIEWS);

  useEffect(() => {
    let alive = true;
    fetchGoogleReviews().then((d) => {
      if (alive && d?.success && d.reviews?.length > 0) {
        const live = d.reviews.map((r) => ({
          name: r.authorName,
          location: r.relativeTime || 'Google Reviewer',
          text: r.text,
          rating: r.rating || 5,
          tag: 'Google Verified',
        }));
        setReviews([...live, ...FEATURED_REVIEWS].slice(0, 6));
      }
    });
    return () => { alive = false; };
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {reviews.map((r, i) => (
        <Reveal key={r.name + i} delay={(i % 3) * 0.06}>
          <div className="card p-6 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex text-gold-500" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-gold-500 text-gold-500" aria-hidden />
                  ))}
                </div>
                {r.tag && (
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-gold-50 text-forest-700 border border-gold-200">
                    {r.tag}
                  </span>
                )}
              </div>
              <p className="text-ink-700 leading-relaxed text-sm sm:text-base">
                “{r.text}”
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-sand-200 flex items-center justify-between">
              <div>
                <div className="font-display font-bold text-ink-950 text-sm">{r.name}</div>
                <div className="text-xs text-ink-500">{r.location}</div>
              </div>
              <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest-700 bg-forest-50 border border-forest-100 px-2.5 py-0.5 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5 text-forest-600" />
                <span>Verified</span>
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

const Home = () => {
  const { data: cars, loading: carsLoading } = useCars();
  const { data: packages, loading: pkgLoading } = usePackages();

  return (
    <>
      {/* 1. TAMIL HERITAGE WARM CREAM HERO WITH ARCHED TEMPLE FRAMES */}
      <section className="relative isolate overflow-hidden bg-sand-50 bg-editorial-grid py-12 sm:py-16 lg:py-20">
        <div className="container-x grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-10 items-center">
          <div className="anim-fade-up">
            <p className="eyebrow">The Temple City&apos;s Own Travels</p>

            <h1 className="h-display text-4xl sm:text-5xl lg:text-[3.85rem] text-ink-950 mt-4 leading-[1.08]">
              Journeys rooted in <br className="hidden sm:inline" />
              <em>Tamil tradition.</em>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-ink-700 max-w-xl leading-relaxed">
              Pilgrimages, hill-station holidays and airport transfers from Madurai — with courteous local drivers and an honest fare at <strong>{SITE.name}</strong>.
            </p>

            <div className="flex flex-wrap gap-2.5 mt-6">
              {[`Since ${SITE.since}`, 'Temple circuits', 'AC Innova & Tempo'].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center rounded-full bg-gold-100/90 border border-gold-300/60 px-4 py-1.5 text-xs font-semibold text-ink-800"
                >
                  {pill}
                </span>
              ))}
            </div>

            <HeroSearchBar />
          </div>

          {/* Right Arched Temple Photo Collage */}
          <div className="relative flex justify-center lg:justify-end anim-fade-up anim-delay-1">
            <div className="relative w-full max-w-[420px] sm:max-w-[460px] pb-8 pl-6 sm:pl-12">
              {/* Large Main Arch */}
              <div className="rounded-t-full rounded-b-2xl overflow-hidden border-[6px] border-white shadow-[var(--shadow-panel)] aspect-[4/5] bg-sand-100">
                <img
                  src={MeenakshiImg}
                  alt="Meenakshi Amman Temple Gopuram in Madurai"
                  className="w-full h-full object-cover"
                  fetchPriority="high"
                />
              </div>

              {/* Smaller Overlapping Arch */}
              <div className="absolute left-0 bottom-0 w-[44%] rounded-t-full rounded-b-2xl overflow-hidden border-[5px] border-white shadow-[var(--shadow-lift)] aspect-[4/5] bg-sand-100">
                <img
                  src={RameswaramImg}
                  alt="Rameswaram Pamban Sea Bridge"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Circular Gold Seal Badge */}
              <div className="absolute top-6 left-2 sm:left-6 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gold-500 text-white border-2 border-dashed border-white/85 shadow-lg flex flex-col items-center justify-center text-center leading-tight p-2">
                <span className="font-display italic text-sm font-bold">Blessed</span>
                <span className="font-display text-sm font-bold">Journeys</span>
                <span className="text-[11px] font-bold tracking-wider mt-0.5">24/7</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SACRED & SCENIC CIRCUITS (4-Column Scenic Row) */}
      <section className="py-12 sm:py-16 bg-sand-50">
        <div className="container-x">
          <SectionHeading
            title="Sacred & scenic circuits"
            action={<ArrowLink to="/packages">View All Circuits</ArrowLink>}
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {DESTINATIONS.slice(0, 8).map((d) => (
              <Link
                key={d.name}
                to={`/packages?q=${encodeURIComponent(d.query)}`}
                className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-ink-950 border border-sand-200 shadow-sm"
              >
                <img src={d.image} alt={d.name} className="img-zoom w-full h-full object-cover opacity-90" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/20 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 text-white flex items-end justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gold-300">{d.region}</span>
                    <h3 className="font-display font-bold text-lg sm:text-xl leading-tight">{d.name}</h3>
                  </div>
                  <span className="w-7 h-7 rounded-full bg-white/15 backdrop-blur-xs grid place-items-center group-hover:bg-forest-600 transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. NUMBERED SERVICE ARCHITECTURE */}
      <section className="py-14 sm:py-20 bg-white border-y border-sand-200">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why travel with us"
            title="Hospitality shaped by Madurai"
            intro="No aggregator surge pricing or last-minute cancellations. Direct dispatch from our Anuppanadi, Madurai office."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICE_PILLARS.map((p, idx) => {
              const Icon = PILLAR_ICONS[p.icon] || ShieldCheck;
              return (
                <Reveal key={p.title} delay={idx * 0.05}>
                  <div className="rounded-2xl bg-sand-50 border border-sand-200 p-6 h-full flex flex-col justify-between border-t-4 border-t-forest-700">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span className="font-display text-2xl font-bold text-gold-600">0{idx + 1}</span>
                        <span className="w-11 h-11 rounded-2xl bg-forest-50 border border-forest-100 text-forest-700 grid place-items-center">
                          <Icon className="w-5 h-5" aria-hidden />
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-lg text-ink-950">{p.title}</h3>
                      <p className="mt-2 text-sm text-ink-600 leading-relaxed">{p.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CURATED TOUR PACKAGES */}
      <section className="py-16 sm:py-20 bg-sand-50">
        <div className="container-x">
          <SectionHeading
            eyebrow="Tour Packages"
            title="Popular South India itineraries"
            intro="Every package includes a private AC vehicle and an experienced local driver."
            action={<ArrowLink to="/packages">Browse All</ArrowLink>}
          />
          {pkgLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-[290px]" />)}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {packages.slice(0, 8).map((pkg, i) => (
                <Reveal key={pkg.id} delay={(i % 4) * 0.04}>
                  <PackageCard pkg={pkg} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. DEEP TERRACOTTA FLEET SPOTLIGHT */}
      <section className="py-16 sm:py-20 bg-forest-950 bg-dark-grid text-white">
        <div className="container-x">
          <SectionHeading
            light
            eyebrow="Our Fleet"
            title="Clean, AC vehicles for every group"
            intro="From Swift Dzire & Toyota Etios sedans to 7-seater Innova Crysta & 20-seater Tempo Travellers."
            action={<Link to="/vehicles" className="btn bg-white text-forest-800 hover:bg-gold-100 font-bold">View Full Fleet <ArrowRight className="w-4 h-4" /></Link>}
          />
          {carsLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-[420px] !bg-white/10" />)}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cars.slice(0, 3).map((car, i) => (
                <Reveal key={car.id} delay={i * 0.06}>
                  <VehicleCard car={car} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. ROUTE EXPLORER MATRIX & MADURAI HUBS */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-x grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Outstation & Local Routes"
              title="Direct cab corridors from Madurai"
              intro="Dedicated one-way drops, round trips, and airport transfers."
            />
            <div className="grid sm:grid-cols-2 gap-3">
              {POPULAR_ROUTES.slice(0, 12).map((r) => (
                <Link
                  key={r.path}
                  to={r.path}
                  className="group flex items-center justify-between gap-3 p-4 rounded-2xl bg-sand-50 border border-sand-200 hover:border-forest-600 hover:bg-white transition-all"
                >
                  <div>
                    <h3 className="font-display font-bold text-sm text-ink-950 group-hover:text-forest-700">{r.label}</h3>
                    <p className="text-[11px] text-ink-500 mt-0.5">{r.detail}</p>
                  </div>
                  <Navigation className="w-4 h-4 text-forest-600 shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-sand-50 border border-sand-200 rounded-3xl p-6 sm:p-8">
            <p className="eyebrow">24/7 City Coverage</p>
            <h3 className="h-display text-2xl text-ink-950 mt-2">Madurai Pickup Hubs</h3>
            <p className="text-sm text-ink-600 mt-2">Doorstep pickups across all major Madurai junctions, bus stands, and neighborhoods.</p>
            <div className="flex flex-wrap gap-2 mt-5">
              {MADURAI_LOCAL_AREAS.slice(0, 18).map((area) => (
                <span key={area} className="inline-flex items-center gap-1 text-xs font-medium bg-white border border-sand-200 text-ink-800 px-3 py-1.5 rounded-full">
                  <MapPin className="w-3 h-3 text-forest-600" aria-hidden /> {area}
                </span>
              ))}
            </div>
            {LOCAL_COMMON_SEARCHES?.length > 0 && (
              <div className="mt-6 pt-5 border-t border-sand-200">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500 mb-3">Popular Searches</p>
                <div className="flex flex-wrap gap-1.5">
                  {LOCAL_COMMON_SEARCHES.slice(0, 8).map((item) => (
                    <Link
                      key={item.label}
                      to={item.path}
                      title={item.desc}
                      className="text-[11px] font-semibold text-forest-800 bg-forest-50 hover:bg-forest-700 hover:text-white transition-colors px-2.5 py-1 rounded-md"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7. VERIFIED REVIEWS (No Client Photos) */}
      <section className="py-16 sm:py-20 bg-sand-50 border-t border-sand-200">
        <div className="container-x">
          <SectionHeading
            eyebrow="Traveller Reviews"
            title="Trusted by families & pilgrims"
            intro={`Verified feedback from guests who travelled across Tamil Nadu and Kerala with ${SITE.name}.`}
            action={
              <a href={SITE.googleReviewsUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                Google Reviews <ArrowUpRight className="w-4 h-4" />
              </a>
            }
          />
          <ReviewsGrid />
        </div>
      </section>

      <CtaBand />
    </>
  );
};

export default Home;
