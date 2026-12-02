import { useMemo, useState } from 'react';
import { Users, Briefcase, Mountain, Plane, CarFront, ChevronDown } from 'lucide-react';
import Hero from '../assets/opt/munnar.webp';
import { useCars } from '../hooks/useCatalog';
import { useBooking } from '../context/BookingContext';
import { VehicleCard } from '../components/cards';
import { CtaBand, PageHero, Reveal, SectionHeading, Skeleton } from '../components/ui';

const GUIDE = [
  { icon: Users, size: '1–4 Travellers', pick: 'Swift Dzire & Etios (Sedan)', text: 'AC sedan rental in Madurai for city rides, airport transfers, solo and couple highway drops.' },
  { icon: Briefcase, size: '5–7 Travellers', pick: 'Toyota Innova Crysta (SUV)', text: '7 seater taxi & SUV rental in Madurai for family tours, mountain ghat climbs, and luggage comfort.' },
  { icon: Mountain, size: '8–20 Travellers', pick: 'Tempo Traveller & Urbania', text: '12, 14, 18, 20-seater luxury group vehicles in Madurai for pilgrim circuits, weddings, and corporate outings.' },
];

const CATEGORIES = [
  { id: 'all', label: 'All Vehicles' },
  { id: 'sedan', label: 'Sedans (4 Seater)' },
  { id: 'suv', label: 'SUVs & Innova (6–7 Seater)' },
  { id: 'tempo', label: 'Tempo Traveller (12+ Seater)' },
];

const VEHICLE_FAQS = [
  {
    q: 'How do I hire an Innova Crysta in Madurai?',
    a: 'You can reserve a 7-seater or 8-seater Toyota Innova Crysta online or by calling +91 63807 07938. We provide dedicated Innova Crysta cabs for local sightseeing, Madurai Airport transfers, and outstation trips to Rameswaram, Kodaikanal, and Munnar.'
  },
  {
    q: 'Are all cabs provided with an experienced private driver?',
    a: 'Yes, all our vehicles are chauffeur-driven by professional, licensed, and background-verified drivers with extensive highway and mountain road experience.'
  },
  {
    q: 'What tempo traveller seating capacities are available in Madurai?',
    a: 'We offer 12-seater, 14-seater, 18-seater Tempo Travellers, and luxury Force Urbanias equipped with individual push-back seats, powerful dual AC, and spacious luggage boots.'
  },
  {
    q: 'Do you offer marriage and wedding car rentals in Madurai?',
    a: 'Yes! We provide decorated luxury sedans, premium Innova Crystas, and tempo travellers for weddings, VIP guest pickups, and family marriage events.'
  }
];

const Vehicles = () => {
  const { data: cars, loading, error } = useCars();
  const { openBooking } = useBooking();
  const [cat, setCat] = useState('all');

  const filteredCars = useMemo(() => {
    if (cat === 'all') return cars;
    return cars.filter((c) => {
      const n = `${c.name} ${c.seats || ''}`.toLowerCase();
      if (cat === 'sedan') return n.includes('dzire') || n.includes('etios') || n.includes('sedan') || n.includes('4');
      if (cat === 'suv') return n.includes('innova') || n.includes('crysta') || n.includes('ertiga') || n.includes('suv') || n.includes('7');
      if (cat === 'tempo') return n.includes('tempo') || n.includes('urbania') || n.includes('traveller') || n.includes('12') || n.includes('14') || n.includes('18');
      return true;
    });
  }, [cars, cat]);

  return (
    <>
      <PageHero
        eyebrow="Our Fleet"
        title="Choose Your Private Cab"
        intro="Every vehicle is air-conditioned, sanitised before each trip, and driven by a chauffeur who knows South India's roads."
        image={Hero}
        pills={['Clear per-km tariffs', 'AC vehicles', '24/7 airport pickups']}
        crumbs={['Fleet']}
      />

      {/* Group-size guide strip */}
      <section className="bg-white border-b border-sand-200 py-8">
        <div className="container-x grid md:grid-cols-3 gap-5">
          {GUIDE.map((g) => (
            <div key={g.pick} className="p-5 rounded-2xl bg-sand-50 border border-sand-200 flex gap-4 items-start">
              <span className="w-11 h-11 shrink-0 rounded-xl bg-forest-700 text-gold-300 grid place-items-center">
                <g.icon className="w-5 h-5" aria-hidden />
              </span>
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-gold-600">{g.size}</p>
                <h3 className="font-display font-bold text-ink-950 mt-0.5">{g.pick}</h3>
                <p className="text-xs sm:text-sm text-ink-600 mt-1">{g.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-sand-50">
        <div className="container-x">
          <SectionHeading
            eyebrow="Available Vehicles"
            title="Our Fleet & Tariffs"
            intro="Filter by vehicle class or choose “Suggest the best vehicle” when booking."
          />

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border cursor-pointer transition-all ${
                  cat === c.id
                    ? 'bg-ink-950 text-gold-300 border-ink-950'
                    : 'bg-white text-ink-700 border-sand-200 hover:border-forest-700'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-[460px]" />)}
            </div>
          ) : filteredCars.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCars.map((c, i) => (
                <Reveal key={c.id} delay={(i % 3) * 0.05}>
                  <VehicleCard car={c} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="card p-10 text-center max-w-xl mx-auto">
              <CarFront className="w-10 h-10 text-gold-500 mx-auto" aria-hidden />
              <h2 className="h-display text-2xl text-ink-950 mt-4">
                {error ? "We couldn't load the fleet right now" : 'No vehicles match this filter'}
              </h2>
              <p className="text-ink-600 mt-3">
                Sedans, SUVs and Tempo Travellers are available — tell us your group size and we'll assign the right vehicle.
              </p>
              <button type="button" onClick={() => openBooking()} className="btn btn-primary mt-6">Request a vehicle</button>
            </div>
          )}

          <p className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-forest-800 bg-forest-50 border border-forest-100 px-4 py-2.5 rounded-full">
            <Plane className="w-4 h-4 text-forest-700" aria-hidden /> Madurai Airport (IXM) pickups are available around the clock.
          </p>

          {/* FAQs */}
          <div className="mt-16 pt-12 border-t border-sand-200 max-w-4xl mx-auto">
            <SectionHeading align="center" eyebrow="Fleet FAQs" title="Car Rental Questions Answered" />
            <div className="space-y-3">
              {VEHICLE_FAQS.map((faq, idx) => (
                <details key={idx} className="group card p-5 open:border-forest-600 transition-colors">
                  <summary className="flex items-center justify-between gap-4 font-display font-bold text-ink-950 cursor-pointer list-none">
                    <span>{faq.q}</span>
                    <ChevronDown className="w-4 h-4 text-gold-600 shrink-0 group-open:rotate-180 transition-transform" />
                  </summary>
                  <p className="mt-3 text-sm text-ink-600 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
};

export default Vehicles;
