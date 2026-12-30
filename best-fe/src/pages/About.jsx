import { MapPin, Clock, Car, HeartHandshake, Compass, Landmark, ArrowUpRight, Award, ShieldCheck } from 'lucide-react';
import Hero from '../assets/opt/madurai-aerial.webp';
import Team1 from '../assets/opt/meenakshi.webp';
import Team2 from '../assets/opt/rameswaram.webp';
import { SITE } from '../data/site';
import { CtaBand, PageHero, Reveal, SectionHeading } from '../components/ui';

const VALUES = [
  { icon: HeartHandshake, title: 'Direct Personal Service', text: 'One point of contact from your first call to the final drop — no call centres, no hand-offs.' },
  { icon: Car, title: 'Sanitised AC Fleet', text: 'Clean sedans, Innova Crysta, and Tempo Travellers driven by highway & ghat-road specialists.' },
  { icon: Compass, title: 'Flexible Itineraries', text: 'Packages are a starting point. We adjust days, temple stops, and vehicles to suit your group.' },
  { icon: Landmark, title: 'Local Heritage Insight', text: 'Temple darshan timings, festival routes, and scenic sunrise spots — our drivers know South India first-hand.' },
];

const MILESTONES = [
  { year: '2015', title: 'Founded in Madurai', desc: 'Started with a dedicated fleet serving Madurai city & Meenakshi temple visitors.' },
  { year: '2019', title: 'Expanded Across TN & Kerala', desc: 'Added 7-seater Innova Crysta & Tempo Travellers for Rameswaram, Kodaikanal, and Munnar circuits.' },
  { year: '24/7', title: 'MADURAI BEST TAXI TRAVEL', desc: 'Round-the-clock IXM airport transfers, one-way drops, and custom South India family tours.' },
];

const About = () => (
  <>
    <PageHero
      eyebrow={`About ${SITE.name}`}
      title="Madurai's Trusted Chauffeur & Tour Partner"
      intro={`Since ${SITE.since}, ${SITE.name} has helped families, pilgrims, and business travellers explore Tamil Nadu and Kerala safely and comfortably.`}
      image={Hero}
      pills={[`Since ${SITE.since}`, 'Open 24/7', 'Tamil Nadu & Kerala']}
      crumbs={['About']}
    />

    <section className="py-16 sm:py-24 bg-white">
      <div className="container-x grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6">
          <p className="eyebrow">Our Story</p>
          <h2 className="h-display text-3xl sm:text-4xl lg:text-[2.75rem] text-ink-950 mt-3">
            Welcome to <span className="text-forest-700">{SITE.name}</span>
          </h2>
          <div className="mt-6 space-y-4 text-base sm:text-lg text-ink-700 leading-relaxed">
            <p>
              Headquartered at Anuppanadi, Chinthamani in Madurai, we are a dedicated travel operator built on punctuality, clean vehicles, and transparent pricing.
            </p>
            <p>
              Whether it is an early-morning pickup at Madurai Airport (IXM), a family pilgrimage to Rameswaram and Palani, or a multi-day hill-station retreat to Kodaikanal and Munnar, every journey is personally coordinated by our 24/7 dispatch desk.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {MILESTONES.map((m) => (
              <div key={m.year} className="flex gap-4 items-start p-4 rounded-2xl bg-sand-50 border border-sand-200">
                <span className="font-mono font-bold text-sm bg-ink-950 text-gold-300 px-3 py-1.5 rounded-lg shrink-0">
                  {m.year}
                </span>
                <div>
                  <h3 className="font-display font-bold text-ink-950">{m.title}</h3>
                  <p className="text-sm text-ink-600 mt-0.5">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Reveal className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <img src={Team1} alt="Meenakshi Amman Temple in Madurai" className="rounded-t-full rounded-b-2xl w-full h-[280px] sm:h-[360px] object-cover border-4 border-white shadow-sm" loading="lazy" />
            <div className="rounded-2xl bg-forest-800 text-white p-5">
              <Award className="w-6 h-6 text-gold-300 mb-2" />
              <p className="font-display font-bold text-xl">10+ Years</p>
              <p className="text-xs text-sand-100 mt-0.5">Serving Madurai &amp; South India</p>
            </div>
          </div>
          <div className="space-y-4 pt-8">
            <div className="rounded-2xl bg-gold-50 border border-gold-200 p-5">
              <ShieldCheck className="w-6 h-6 text-forest-700 mb-2" />
              <p className="font-display font-bold text-xl text-ink-950">Verified Drivers</p>
              <p className="text-xs text-ink-600 mt-0.5">Licensed &amp; ghat-certified chauffeurs</p>
            </div>
            <img src={Team2} alt="Rameswaram Pamban Sea Bridge" className="rounded-t-full rounded-b-2xl w-full h-[280px] sm:h-[360px] object-cover border-4 border-white shadow-sm" loading="lazy" />
          </div>
        </Reveal>
      </div>
    </section>

    <section className="py-16 sm:py-20 bg-sand-50 bg-editorial-grid border-y border-sand-200">
      <div className="container-x">
        <SectionHeading align="center" eyebrow="What We Stand For" title="How we look after every guest" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.06} className="card p-6 border-t-4 border-t-gold-500">
              <div className="flex items-center justify-between mb-4">
                <span className="w-11 h-11 rounded-2xl bg-forest-700 text-white grid place-items-center">
                  <v.icon className="w-5 h-5" aria-hidden />
                </span>
                <span className="font-mono text-sm font-bold text-ink-400">0{i + 1}</span>
              </div>
              <h3 className="font-display font-bold text-lg text-ink-950">{v.title}</h3>
              <p className="text-sm text-ink-600 mt-2 leading-relaxed">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 sm:py-20 bg-white">
      <div className="container-x grid md:grid-cols-2 gap-6">
        <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="card card-hover p-8 block">
          <MapPin className="w-7 h-7 text-forest-700" aria-hidden />
          <h3 className="h-display text-2xl text-ink-950 mt-4">Head Office — Anuppanadi, Madurai</h3>
          <address className="not-italic text-ink-700 mt-3 leading-relaxed">
            {SITE.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
          </address>
          <span className="inline-flex items-center gap-1 mt-5 font-bold text-forest-700">
            Open in Google Maps <ArrowUpRight className="w-4 h-4" aria-hidden />
          </span>
        </a>
        <a href={SITE.phoneHref} className="card card-hover p-8 block !bg-ink-950 !border-ink-900 text-white">
          <Clock className="w-7 h-7 text-gold-400" aria-hidden />
          <h3 className="h-display text-2xl mt-4">24/7 Dispatch Desk</h3>
          <p className="text-ink-300 mt-3">
            Our reservation desk is open 24 hours a day, 7 days a week — for new bookings and for guests already on the road.
          </p>
          <span className="block mt-5 font-mono text-2xl font-extrabold text-gold-400">{SITE.phoneDisplay}</span>
        </a>
      </div>
    </section>

    <CtaBand title={`Travel South India with ${SITE.name}.`} />
  </>
);

export default About;
