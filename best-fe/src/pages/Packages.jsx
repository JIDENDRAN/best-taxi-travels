import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, Compass } from 'lucide-react';
import Hero from '../assets/opt/kodaikanal.webp';
import { usePackages } from '../hooks/useCatalog';
import { useBooking } from '../context/BookingContext';
import { PackageCard } from '../components/cards';
import { CtaBand, PageHero, Reveal, Skeleton } from '../components/ui';
import { DESTINATIONS } from '../data/site';
import { durationDays } from '../utils/format';

const DURATIONS = [
  { id: '', label: 'Any Duration' },
  { id: '1', label: '1 Day' },
  { id: '2-3', label: '2–3 Days' },
  { id: '4+', label: '4+ Days' },
];

const Packages = () => {
  const { data: packages, loading, error } = usePackages();
  const { openBooking } = useBooking();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const dur = params.get('days') || '';

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return packages.filter((p) => {
      const hay = `${p.name} ${p.places || ''} ${p.location || ''}`.toLowerCase();
      if (needle && !hay.includes(needle)) return false;
      if (dur) {
        const d = durationDays(p.duration);
        if (d === null) return false;
        if (dur === '1' && d !== 1) return false;
        if (dur === '2-3' && (d < 2 || d > 3)) return false;
        if (dur === '4+' && d < 4) return false;
      }
      return true;
    });
  }, [packages, q, dur]);

  const chips = useMemo(
    () => DESTINATIONS.filter((d) => packages.some((p) => `${p.name} ${p.places || ''} ${p.location || ''}`.toLowerCase().includes(d.query.toLowerCase()))),
    [packages]
  );

  return (
    <>
      <PageHero
        eyebrow="Tour Packages"
        title="South India Tour Packages"
        intro="Temple circuits, hill-station escapes, and coastal getaways — each one adjustable to your dates, group size, and pace."
        image={Hero}
        pills={['Private AC vehicle', 'Local driver', 'Fully customisable']}
        crumbs={['Tour packages']}
      />

      {/* Filter Bar */}
      <div className="sticky top-[72px] lg:top-[78px] z-30 bg-white/95 backdrop-blur-md border-b border-sand-200">
        <div className="container-x py-3.5 flex flex-col lg:flex-row gap-3 lg:items-center">
          <div className="relative lg:w-80">
            <Search className="w-4 h-4 text-ink-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden />
            <label htmlFor="pkg-search" className="sr-only">Search packages</label>
            <input
              id="pkg-search"
              type="search"
              value={q}
              onChange={(e) => update('q', e.target.value)}
              placeholder="Search place or temple..."
              className="field !pl-10 !min-h-10"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 lg:flex-1 py-0.5" role="group" aria-label="Filter by destination">
            {chips.map((c) => {
              const active = q.toLowerCase() === c.query.toLowerCase();
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => update('q', active ? '' : c.query)}
                  aria-pressed={active}
                  className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
                    active ? 'bg-forest-700 text-white border-forest-700' : 'bg-sand-50 text-ink-700 border-sand-200 hover:border-forest-700'
                  }`}
                >
                  {c.name}
                </button>
              );
            })}
          </div>

          <div className="flex gap-1.5 shrink-0">
            {DURATIONS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => update('days', d.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
                  dur === d.id ? 'bg-ink-950 text-gold-300 border-ink-950' : 'bg-white text-ink-700 border-sand-200 hover:border-ink-950'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="py-12 sm:py-16 bg-sand-50">
        <div className="container-x">
          {!loading && (
            <div className="flex flex-wrap items-center gap-4 mb-8" aria-live="polite">
              <p className="font-mono text-xs uppercase tracking-wider font-bold text-ink-600">
                Showing {filtered.length} {filtered.length === 1 ? 'package' : 'packages'}{q && <> · “{q}”</>}
              </p>
              {(q || dur) && (
                <button type="button" onClick={() => setParams({}, { replace: true })} className="text-xs font-bold inline-flex items-center gap-1 text-forest-700 hover:underline cursor-pointer">
                  <X className="w-3.5 h-3.5" aria-hidden /> Clear filters
                </button>
              )}
            </div>
          )}

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-[290px]" />)}
            </div>
          ) : filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((p, i) => (
                <Reveal key={p.id} delay={(i % 4) * 0.04}>
                  <PackageCard pkg={p} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="card p-10 text-center max-w-xl mx-auto">
              <Compass className="w-10 h-10 mx-auto text-gold-500" aria-hidden />
              <h2 className="h-display text-2xl text-ink-950 mt-4">
                {error ? "Couldn't load packages right now" : 'No package matches that filter'}
              </h2>
              <p className="text-ink-600 mt-3">Tell us where you'd like to go and we'll craft a custom itinerary for your dates.</p>
              <button type="button" onClick={() => openBooking()} className="btn btn-primary mt-6">Request Custom Plan</button>
            </div>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
};

export default Packages;
