import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, Car, Plane, Clock, Map, Headphones, ShieldCheck, Sparkles,
  ReceiptText, Star, PhoneCall, CheckCircle2, MapPin, Navigation
} from 'lucide-react';
import HeroImg from '../assets/opt/madurai-aerial.webp';
import {
  DESTINATIONS, POPULAR_ROUTES, SERVICE_PILLARS, SITE, whatsappLink,
  MADURAI_LOCAL_AREAS, LOCAL_COMMON_SEARCHES, TRAVELLER_PHOTOS
} from '../data/site';
import { useCars, usePackages } from '../hooks/useCatalog';
import { fetchGoogleReviews } from '../utils/googleReviewsService';
import { PackageCard, VehicleCard } from '../components/cards';
import { ArrowLink, CtaBand, Reveal, SectionHeading, Skeleton } from '../components/ui';

const PILLAR_ICONS = { clock: Headphones, steering: ShieldCheck, sparkle: Sparkles, receipt: ReceiptText };

const TABS = [
  { id: 'outstation', label: 'Outstation', icon: Car },
  { id: 'airport', label: 'Airport', icon: Plane },
  { id: 'local', label: 'Hourly', icon: Clock },
  { id: 'package', label: 'Packages', icon: Map },
];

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

const formatTime = (t) => {
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  if (isNaN(h) || isNaN(m)) return t;
  const d = new Date();
  d.setHours(h, m);
  return d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
};

/* ── Vertical Interactive Trip Planner Card ───────────────────── */
function BookingPlannerCard() {
  const { data: cars } = useCars();
  const { data: packages } = usePackages();
  const [tab, setTab] = useState('outstation');
  const [way, setWay] = useState('oneway');
  const [q, setQ] = useState({
    fromLocation: 'Madurai',
    toLocation: '',
    packageType: 'Custom Trip',
    date: '',
    time: '',
    vehicle: 'Select Vehicle',
  });
  const set = (k) => (e) => setQ((s) => ({ ...s, [k]: e.target.value }));

  const chooseTab = (id) => {
    setTab(id);
    if (id === 'airport' && !q.toLocation) setQ((s) => ({ ...s, toLocation: 'Madurai Airport (IXM)' }));
  };

  const submit = (e) => {
    e.preventDefault();
    const pkg = packages.find((p) => p.name === q.packageType);
    const destination = tab === 'package' ? (pkg?.location || pkg?.name || q.packageType) : q.toLocation;

    const tripTypeLabel =
      tab === 'outstation'
        ? `Outstation (${way === 'roundtrip' ? 'Round Trip' : 'One Way'})`
        : tab === 'airport'
        ? 'Airport Taxi'
        : tab === 'local'
        ? 'Hourly Rental / Local'
        : `Tour Package${q.packageType && q.packageType !== 'Custom Trip' ? `: ${q.packageType}` : ''}`;

    const lines = [
      '*New Cab Booking Request*',
      '',
      `*Trip:* ${tripTypeLabel}`,
      `*From:* ${q.fromLocation || 'Madurai'}`,
      ...(destination ? [`*To:* ${destination}`] : []),
      ...(q.date ? [`*Pickup Date:* ${formatDate(q.date)}`] : []),
      ...(q.time ? [`*Pickup Time:* ${formatTime(q.time)}`] : []),
      ...(q.vehicle && q.vehicle !== 'Select Vehicle' ? [`*Cab Type:* ${q.vehicle}`] : []),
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
      className="bg-white text-ink-900 rounded-3xl p-5 sm:p-7 shadow-[var(--shadow-panel)] border border-white/20"
      aria-label="Book a cab"
    >
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-sand-200">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-gold-600">Instant Dispatch</p>
          <h2 className="font-display font-extrabold text-xl text-ink-950">Plan Your Ride</h2>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-forest-700 bg-forest-50 border border-forest-100 px-2.5 py-1 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-leaf-500 animate-pulse" aria-hidden />
          24/7 Ready
        </span>
      </div>

      {/* Mode Tabs */}
      <div className="grid grid-cols-4 gap-1.5 bg-sand-100 p-1 rounded-2xl mt-4" role="tablist">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => chooseTab(id)}
            className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold cursor-pointer transition-all ${
              tab === id ? 'bg-ink-950 text-white shadow-xs' : 'text-ink-600 hover:text-ink-950'
            }`}
          >
            <Icon className={`w-3.5 h-3.5 ${tab === id ? 'text-gold-400' : ''}`} aria-hidden />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {tab === 'outstation' && (
        <div className="flex gap-5 mt-4 text-xs font-bold text-ink-700" role="radiogroup" aria-label="Trip direction">
          {[['oneway', 'One-Way Drop'], ['roundtrip', 'Round Trip']].map(([id, label]) => (
            <label key={id} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="way"
                value={id}
                checked={way === id}
                onChange={() => setWay(id)}
                className="w-4 h-4 accent-[var(--color-forest-700)]"
              />
              {label}
            </label>
          ))}
        </div>
      )}

      <div className="mt-4 space-y-3">
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="bp-from" className="field-label">Pickup City / Area</label>
            <input id="bp-from" className="field" value={q.fromLocation} onChange={set('fromLocation')} placeholder="e.g. Madurai" autoComplete="off" />
          </div>
          <div>
            {tab === 'package' ? (
              <>
                <label htmlFor="bp-pkg" className="field-label">Tour Package</label>
                <select id="bp-pkg" className="field" value={q.packageType} onChange={set('packageType')}>
                  <option value="Custom Trip">Custom Trip</option>
                  {packages.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
                </select>
              </>
            ) : (
              <>
                <label htmlFor="bp-to" className="field-label">{tab === 'local' ? 'Places to Visit' : 'Drop Destination'}</label>
                <input
                  id="bp-to"
                  className="field"
                  value={q.toLocation}
                  onChange={set('toLocation')}
                  placeholder={tab === 'local' ? 'City sightseeing' : 'e.g. Rameswaram'}
                  autoComplete="off"
                />
              </>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="bp-date" className="field-label">Pickup Date</label>
            <input id="bp-date" type="date" min={todayISO()} className="field" value={q.date} onChange={set('date')} />
          </div>
          <div>
            <label htmlFor="bp-time" className="field-label">Pickup Time</label>
            <input id="bp-time" type="time" className="field" value={q.time} onChange={set('time')} />
          </div>
        </div>

        <div>
          <label htmlFor="bp-car" className="field-label">Preferred Cab</label>
          <select id="bp-car" className="field" value={q.vehicle} onChange={set('vehicle')}>
            <option value="Select Vehicle">Suggest the best vehicle</option>
            {cars.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
        </div>
      </div>

      <button type="submit" className="btn btn-primary w-full !min-h-12 mt-5 text-base">
        Get Instant Quote on WhatsApp <ArrowRight className="w-4 h-4" />
      </button>
      <p className="text-[11px] text-ink-500 text-center mt-2.5">
        Zero advance payment required · Instant confirmation from {SITE.name}
      </p>
    </form>
  );
}

/* ── Customer Reviews ─────────────────────────────────────────── */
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
                <div className="flex text-gold-400" aria-label={`${r.rating} out of 5 stars`}>
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-gold-400 text-gold-400" aria-hidden />
                  ))}
                </div>
                {r.tag && (
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-sand-100 text-ink-700 border border-sand-200">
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
  const [heroPkg, ...restDestinations] = DESTINATIONS;

  return (
    <>
      {/* 1. ASYMMETRIC SPLIT EDITORIAL HERO */}
      <section className="relative isolate overflow-hidden bg-forest-950 bg-dark-grid text-white py-12 sm:py-16 lg:py-20 border-b border-white/10">
        <img
          src={HeroImg}
          alt=""
          aria-hidden
          className="absolute inset-0 -z-10 w-full h-full object-cover opacity-15"
          fetchPriority="high"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-forest-950/95 via-forest-950/85 to-ink-950/95" />

        <div className="container-x grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center">
          <div className="anim-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/8 border border-white/15 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-gold-300">
              <span className="w-2 h-2 rounded-full bg-gold-400" aria-hidden />
              Est. {SITE.since} · Palanganatham, Madurai
            </span>

            <h1 className="h-display text-4xl sm:text-5xl lg:text-[3.6rem] mt-5 tracking-tight">
              Trusted Taxi &amp; Tour Service Across <span className="text-gold-400">South India.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-forest-100/90 max-w-xl leading-relaxed">
              Welcome to <strong>{SITE.name}</strong>. Chauffeur-driven sedans, Innova Crysta &amp; Tempo Travellers for Madurai Airport (IXM), temple circuits, and outstation drops.
            </p>

            <div className="flex flex-wrap gap-3 mt-7">
              <a href={SITE.phoneHref} className="btn btn-primary">
                <PhoneCall className="w-4 h-4" /> Call {SITE.phoneDisplay}
              </a>
              <Link to="/vehicles" className="btn btn-ghost-light">
                Explore Fleet <ArrowRight className="w-4 h-4 text-gold-300" />
              </Link>
            </div>

            <dl className="grid grid-cols-3 gap-3 sm:gap-4 mt-10 pt-8 border-t border-white/10 max-w-lg">
              {[
                { v: '24/7', l: 'Live Dispatch' },
                { v: 'IXM', l: 'Airport Pickup' },
                { v: 'TN & KL', l: 'All Routes' },
              ].map((s) => (
                <div key={s.l}>
                  <dt className="font-mono text-xl sm:text-2xl font-bold text-gold-300">{s.v}</dt>
                  <dd className="text-xs text-ink-300 mt-0.5">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="anim-fade-up anim-delay-1">
            <BookingPlannerCard />
          </div>
        </div>
      </section>

      {/* 2. NUMBERED SERVICE ARCHITECTURE */}
      <section className="py-14 sm:py-20 bg-sand-50 bg-editorial-grid border-b border-sand-200">
        <div className="container-x">
          <SectionHeading
            eyebrow="Why travel with us"
            title="Built around punctuality & clear fares"
            intro="No aggregator surge pricing or last-minute cancellations. Direct dispatch from our Madurai office."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICE_PILLARS.map((p, idx) => {
              const Icon = PILLAR_ICONS[p.icon] || ShieldCheck;
              return (
                <Reveal key={p.title} delay={idx * 0.05}>
                  <div className="card p-6 h-full flex flex-col justify-between border-t-4 border-t-forest-700">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span className="font-mono text-2xl font-bold text-gold-500">0{idx + 1}</span>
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

      {/* 3. BENTO-GRID DESTINATIONS */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Destinations"
            title="Where we take you from Madurai"
            intro="Temple towns, misty Western Ghats hill stations, and Kerala backwaters."
            action={<ArrowLink to="/packages">All Tour Packages</ArrowLink>}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[220px]">
            {heroPkg && (
              <Link
                to={`/packages?q=${encodeURIComponent(heroPkg.query)}`}
                className="group relative sm:col-span-2 lg:row-span-2 rounded-3xl overflow-hidden bg-ink-950 border border-sand-200"
              >
                <img src={heroPkg.image} alt={heroPkg.name} className="img-zoom w-full h-full object-cover opacity-85" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/25 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest bg-gold-500 text-white px-3 py-1 rounded-full">
                    Featured Hub · {heroPkg.region}
                  </span>
                </div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="h-display text-3xl sm:text-4xl">{heroPkg.name}</h3>
                  <p className="text-sand-200 mt-1.5 text-sm sm:text-base">{heroPkg.note}</p>
                </div>
              </Link>
            )}

            {restDestinations.slice(0, 6).map((d) => (
              <Link
                key={d.name}
                to={`/packages?q=${encodeURIComponent(d.query)}`}
                className="group relative rounded-2xl overflow-hidden bg-ink-950 border border-sand-200"
              >
                <img src={d.image} alt={d.name} className="img-zoom w-full h-full object-cover opacity-85" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between gap-2">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-gold-300">{d.region}</span>
                    <h3 className="font-display font-bold text-xl leading-tight">{d.name}</h3>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-xs grid place-items-center group-hover:bg-gold-500 transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CURATED TOUR PACKAGES */}
      <section className="py-16 sm:py-20 bg-sand-50 border-y border-sand-200">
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

      {/* 5. DARK OBSIDIAN FLEET SPOTLIGHT */}
      <section className="py-16 sm:py-20 bg-forest-950 bg-dark-grid text-white">
        <div className="container-x">
          <SectionHeading
            light
            eyebrow="Our Fleet"
            title="Clean, AC vehicles for every group size"
            intro="From Swift Dzire & Toyota Etios sedans to 7-seater Innova Crysta & 20-seater Tempo Travellers."
            action={<Link to="/vehicles" className="btn btn-primary">View Full Fleet <ArrowRight className="w-4 h-4" /></Link>}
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
                  className="group flex items-center justify-between gap-3 p-4 rounded-2xl bg-sand-50 border border-sand-200 hover:border-forest-700 hover:bg-white transition-all"
                >
                  <div>
                    <h3 className="font-display font-bold text-sm text-ink-950 group-hover:text-forest-700">{r.label}</h3>
                    <p className="font-mono text-[11px] text-ink-500 mt-0.5">{r.detail}</p>
                  </div>
                  <Navigation className="w-4 h-4 text-gold-600 shrink-0 group-hover:translate-x-0.5 transition-transform" aria-hidden />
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
                  <MapPin className="w-3 h-3 text-gold-500" aria-hidden /> {area}
                </span>
              ))}
            </div>
            {LOCAL_COMMON_SEARCHES?.length > 0 && (
              <div className="mt-6 pt-5 border-t border-sand-200">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-500 mb-3">Popular Searches</p>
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

      {/* 7. VERIFIED REVIEWS & TRAVELLER GALLERY */}
      <section className="py-16 sm:py-20 bg-sand-50 border-t border-sand-200">
        <div className="container-x">
          <SectionHeading
            eyebrow="Traveller Reviews"
            title="Trusted by families & pilgrims"
            intro="Real feedback from guests who travelled across Tamil Nadu and Kerala with MADURAI BEST TAXI TRAVEL."
            action={
              <a href={SITE.googleReviewsUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                Google Reviews <ArrowUpRight className="w-4 h-4" />
              </a>
            }
          />
          <ReviewsGrid />

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-5 gap-3">
            {TRAVELLER_PHOTOS.slice(0, 5).map((photo, idx) => (
              <div key={idx} className="rounded-2xl overflow-hidden aspect-square border border-sand-200 bg-white">
                <img src={photo.src} alt={photo.alt} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
};

export default Home;
