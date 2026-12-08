import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, Clock, Camera, ArrowUpRight } from 'lucide-react';
import Logo from '../../assets/brand_logo.jpg';
import { NAV_LINKS, POPULAR_ROUTES, SITE } from '../../data/site';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-950 bg-dark-grid text-sand-100 border-t border-gold-500/20">
      <div className="container-x pt-16 pb-10">
        <div className="pb-12 mb-12 border-b border-white/10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <Link to="/" className="inline-flex items-center gap-4 group">
              <div className="bg-white p-1 rounded-full shadow-lg border border-gold-300/60 shrink-0">
                <img
                  src={Logo}
                  alt={SITE.name}
                  className="h-14 w-14 object-contain rounded-full group-hover:scale-105 transition-transform duration-200"
                  loading="lazy"
                />
              </div>
              <span className="leading-none">
                <span className="block font-display font-bold text-2xl sm:text-3xl tracking-tight text-white">MADURAI BEST</span>
                <span className="block text-xs sm:text-sm font-bold tracking-[0.24em] text-gold-300 mt-1.5">TAXI TRAVEL</span>
              </span>
            </Link>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-sand-200/80 max-w-xl">
              Pilgrimages, hill-station holidays, and airport transfers from Palanganatham, Madurai — with courteous local drivers since {SITE.since}.
            </p>
          </div>

          <div className="lg:col-span-5 bg-forest-900/90 border border-gold-400/25 rounded-2xl p-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-300">24/7 Booking Desk</p>
              <a href={SITE.phoneHref} className="block font-display text-xl sm:text-2xl font-bold text-white mt-1 hover:text-gold-300 transition-colors">
                {SITE.phoneDisplay}
              </a>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a href={SITE.phoneHref} className="btn btn-primary !min-h-10 !px-4 !text-xs"><Phone className="w-3.5 h-3.5" /> Call Now</a>
              <a href={SITE.whatsappHref} target="_blank" rel="noreferrer" className="btn btn-whatsapp !min-h-10 !px-4 !text-xs"><MessageCircle className="w-3.5 h-3.5" /> WhatsApp</a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-300 mb-4 font-sans">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="text-sand-200/80 hover:text-white transition-colors inline-flex items-center gap-1">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-2">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-300 mb-4 font-sans">Sacred &amp; Outstation Routes</h3>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {POPULAR_ROUTES.map((r) => (
                <li key={r.path}>
                  <Link to={r.path} className="text-sand-200/80 hover:text-gold-300 transition-colors inline-flex items-center gap-1">
                    {r.label} <ArrowUpRight className="w-3 h-3 opacity-40" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-300 mb-4 font-sans">Head Office</h3>
            <ul className="space-y-3.5 text-sm text-sand-200/80">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-gold-300 mt-0.5 shrink-0" aria-hidden />
                <address className="not-italic leading-relaxed">
                  {SITE.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
                </address>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4 h-4 text-gold-300 mt-0.5 shrink-0" aria-hidden />
                <a href={`mailto:${SITE.email}`} className="hover:text-white break-all">{SITE.email}</a>
              </li>
              <li className="flex gap-3">
                <Clock className="w-4 h-4 text-gold-300 mt-0.5 shrink-0" aria-hidden />
                <span>Open 24 hours, 7 days</span>
              </li>
              <li className="flex gap-3">
                <Camera className="w-4 h-4 text-gold-300 mt-0.5 shrink-0" aria-hidden />
                <a href={SITE.instagram} target="_blank" rel="noreferrer" className="hover:text-white">@maduraibesttourstravels</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-4 items-center justify-between text-xs text-sand-200/60">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
            <Link to="/admin/login" className="hover:text-white transition-colors">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
