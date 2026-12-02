import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Clock, MapPin, Check, ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { usePackages } from '../hooks/useCatalog';
import { useBooking } from '../context/BookingContext';
import { getPackageImage } from '../utils/imageImports';
import { PackageCard } from '../components/cards';
import { CtaBand, PageHero, Skeleton } from '../components/ui';
import { formatPrice } from '../utils/format';
import { SITE, whatsappLink } from '../data/site';

const INCLUDED = [
  'Private AC vehicle for your group',
  'Experienced local chauffeur',
  'Pickup & drop at hotel, station or airport',
  'Itinerary adjusted to temple timings',
];

export default function PackageDetail() {
  const { id } = useParams();
  const { data: packages, loading } = usePackages();
  const { openBooking } = useBooking();
  const pkg = packages.find((p) => String(p.id) === String(id));

  useEffect(() => {
    if (pkg) document.title = `${pkg.name} | ${SITE.name}`;
  }, [pkg]);

  if (loading) {
    return (
      <div className="container-x py-16 space-y-6">
        <Skeleton className="h-[380px]" />
        <Skeleton className="h-10 w-2/3" />
      </div>
    );
  }

  if (!pkg) {
    return (
      <section className="container-x py-24">
        <p className="eyebrow">Package Not Found</p>
        <h1 className="h-display text-4xl sm:text-5xl text-ink-950 mt-4 max-w-2xl">This package isn't available.</h1>
        <p className="mt-5 text-lg text-ink-600 max-w-xl">It may have been updated or removed. Browse current tours or ask us for a custom plan.</p>
        <div className="flex flex-wrap gap-3 mt-8">
          <Link to="/packages" className="btn btn-dark">All packages <ArrowRight className="w-4 h-4" /></Link>
          <button type="button" onClick={() => openBooking()} className="btn btn-outline">Plan a custom trip</button>
        </div>
      </section>
    );
  }

  const price = formatPrice(pkg.price);
  const related = packages.filter((p) => p.id !== pkg.id).slice(0, 3);
  const book = () => openBooking({ packageType: pkg.name, toLocation: pkg.location || '' });

  return (
    <>
      <PageHero
        eyebrow="Tour Package"
        title={pkg.name}
        intro={pkg.places ? `Highlights: ${pkg.places}` : `Private chauffeur-driven tour by ${SITE.name}.`}
        image={getPackageImage(pkg.image)}
        pills={[pkg.duration, pkg.location].filter(Boolean)}
        crumbs={['Tour packages', pkg.name]}
      />

      <section className="py-12 sm:py-16 bg-sand-50">
        <div className="container-x grid lg:grid-cols-[1fr_380px] gap-10 lg:gap-12 items-start">
          <div className="space-y-8">
            <div className="rounded-3xl overflow-hidden aspect-[16/9] bg-white border border-sand-200 shadow-sm">
              <img src={getPackageImage(pkg.image)} alt={pkg.name} className="w-full h-full object-cover" />
            </div>

            {pkg.places && (
              <div className="card p-6 sm:p-8">
                <p className="eyebrow">Places Covered</p>
                <p className="font-display font-bold text-xl sm:text-2xl text-ink-950 mt-3 leading-snug">{pkg.places}</p>
              </div>
            )}

            <div className="card p-6 sm:p-8">
              <p className="eyebrow">Included With Every Tour</p>
              <ul className="mt-5 grid sm:grid-cols-2 gap-3.5">
                {INCLUDED.map((x) => (
                  <li key={x} className="flex items-center gap-3 rounded-xl bg-sand-50 border border-sand-200 px-4 py-3 text-sm font-semibold text-ink-800">
                    <span className="w-7 h-7 rounded-full bg-forest-700 text-gold-300 grid place-items-center shrink-0">
                      <Check className="w-4 h-4" aria-hidden />
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs sm:text-sm text-ink-500">
                Tolls, parking, permits and entry tickets are confirmed transparently with your quote. Want an extra stop or day? Just tell us when you book.
              </p>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 rounded-3xl bg-ink-950 text-white p-6 sm:p-8 border border-white/10 shadow-[var(--shadow-panel)]">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold-400">Package Fare</p>
            {price ? (
              <>
                <p className="font-mono text-4xl font-extrabold text-white mt-2">{price}</p>
                <p className="text-xs text-ink-300 mt-1">Starting fare · depends on vehicle &amp; dates.</p>
              </>
            ) : (
              <p className="h-display text-3xl text-white mt-2">Fare on request</p>
            )}

            <div className="flex flex-wrap gap-2 mt-4">
              {pkg.duration && (
                <span className="inline-flex items-center gap-1.5 text-xs bg-white/10 px-3 py-1 rounded-full">
                  <Clock className="w-3.5 h-3.5 text-gold-400" /> {pkg.duration}
                </span>
              )}
              {pkg.location && (
                <span className="inline-flex items-center gap-1.5 text-xs bg-white/10 px-3 py-1 rounded-full">
                  <MapPin className="w-3.5 h-3.5 text-gold-400" /> {pkg.location}
                </span>
              )}
            </div>

            <div className="space-y-2.5 mt-6 pt-6 border-t border-white/10">
              <button type="button" onClick={book} className="btn btn-primary w-full">
                Book This Package <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={whatsappLink(`Hi, I'm interested in the "${pkg.name}" package. Please share details.`)}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp w-full"
              >
                <MessageCircle className="w-4 h-4" /> Ask on WhatsApp
              </a>
              <a href={SITE.phoneHref} className="btn btn-ghost-light w-full">
                <Phone className="w-4 h-4 text-gold-400" /> {SITE.phoneDisplay}
              </a>
            </div>
            <p className="text-[11px] text-ink-400 mt-4 text-center">No advance payment required to request a quote.</p>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="container-x mt-16 pt-12 border-t border-sand-200">
            <h2 className="h-display text-2xl sm:text-3xl text-ink-950 mb-6">More Tour Packages</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((p) => <PackageCard key={p.id} pkg={p} />)}
            </div>
          </div>
        )}
      </section>

      <CtaBand />
    </>
  );
}
