import { Link } from 'react-router-dom';
import { MapPin, Clock, ArrowRight, Users, Snowflake, ArrowUpRight } from 'lucide-react';
import { getPackageImage, getVehicleImage } from '../utils/imageImports';
import { formatPrice, parseTariff } from '../utils/format';
import { useBooking } from '../context/BookingContext';

export function PackageCard({ pkg }) {
  const price = formatPrice(pkg.price);

  return (
    <Link to={`/packages/${pkg.id}`} className="group card card-hover overflow-hidden flex flex-col h-full">
      <span className="block relative aspect-[16/10] overflow-hidden bg-sand-100">
        <img src={getPackageImage(pkg.image)} alt={pkg.name} loading="lazy" className="img-zoom w-full h-full object-cover" />
        <span className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
        {(pkg.duration || pkg.location) && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-forest-900/90 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1 border border-gold-300/30">
            {pkg.duration ? <><Clock className="w-3 h-3 text-gold-300" aria-hidden />{pkg.duration}</> : <><MapPin className="w-3 h-3 text-gold-300" aria-hidden />{pkg.location}</>}
          </span>
        )}
      </span>
      <span className="p-5 flex flex-col flex-1 bg-white">
        <span className="font-display font-bold text-[1.1rem] text-ink-950 group-hover:text-forest-700 transition-colors leading-snug">
          {pkg.name}
        </span>
        <span className="mt-auto pt-4 border-t border-sand-100 flex items-center justify-between gap-3">
          <span className="font-bold text-base text-forest-700">{price || 'Fare on request'}</span>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-ink-600 group-hover:text-forest-600 transition-colors">
            Explore <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
          </span>
        </span>
      </span>
    </Link>
  );
}

export function VehicleCard({ car }) {
  const { openBooking } = useBooking();
  const price = formatPrice(car.price);
  const plans = parseTariff(car.desc);

  return (
    <article className="group card card-hover overflow-hidden flex flex-col h-full">
      <div className="relative aspect-[16/10] grid place-items-center p-6 bg-gradient-to-br from-sand-100 via-sand-50 to-gold-50 border-b border-sand-200 overflow-hidden">
        <img src={getVehicleImage(car.image)} alt={car.name} loading="lazy" className="img-zoom max-h-full max-w-full object-contain mix-blend-multiply" />
        {price && (
          <span className="absolute right-3 top-3 rounded-full bg-forest-800 text-gold-100 text-xs font-bold px-3.5 py-1.5 shadow-sm">
            {price}
          </span>
        )}
      </div>
      <div className="p-5 sm:p-6 flex flex-col flex-1 bg-white">
        <h3 className="h-display text-xl sm:text-2xl text-ink-950">{car.name}</h3>
        <ul className="flex flex-wrap gap-2 mt-3 text-xs font-semibold text-ink-800">
          {car.seats && (
            <li className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-3 py-1">
              <Users className="w-3.5 h-3.5 text-forest-700" aria-hidden />{car.seats}
            </li>
          )}
          {car.ac && (
            <li className="inline-flex items-center gap-1.5 rounded-full bg-forest-50 border border-forest-100 px-3 py-1 text-forest-800">
              <Snowflake className="w-3.5 h-3.5 text-forest-700" aria-hidden />{car.ac}
            </li>
          )}
        </ul>
        {plans.length > 0 ? (
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {plans.map((plan) => (
              <div key={plan.title} className="rounded-xl bg-sand-50 border border-sand-200 p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-forest-700">{plan.title}</p>
                <dl className="mt-1.5 space-y-1 text-xs">
                  {plan.rows.map(([k, v], i) => (
                    <div key={i}>
                      {k && <dt className="text-ink-500">{k}</dt>}
                      <dd className="font-bold text-ink-950">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        ) : (
          car.desc && <p className="mt-3 text-sm text-ink-600 line-clamp-3 whitespace-pre-line">{car.desc}</p>
        )}
        <div className="flex-1" />
        <button type="button" onClick={() => openBooking({ vehicle: car.name })} className="btn btn-primary w-full mt-5">
          Book This Vehicle <ArrowRight className="w-4 h-4" aria-hidden />
        </button>
      </div>
    </article>
  );
}
