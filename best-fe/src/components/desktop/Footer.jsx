import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, Clock, Camera, ArrowUpRight } from 'lucide-react';
import Logo from '../../assets/brand_logo.jpg';
import { NAV_LINKS, POPULAR_ROUTES, SITE } from '../../data/site';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-950 bg-dark-grid text-sand-200 border-t border-white/10">
      <div className="container-x pt-16 pb-10">
        {/* Top brand & dispatch row */}
        <div className="pb-12 mb-12 border-b border-white/10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <Link to="/" className="inline-flex items-center gap-4 group">
              <div className="bg-white p-1.5 rounded-2xl shadow-lg border border-white/20 shrink-0">
                <img
                  src={Logo}
                  alt={SITE.name}
                  className="h-14 w-14 object-contain rounded-xl group-hover:scale-105 transition-transform duration-200"
                  loading="lazy"
                />
              </div>
              <span className="leading-none">
                <span className="block font-extrabold text-2xl sm:text-3xl tracking-tight text-white">MADURAI BEST</span>
                <span className="block font-mono text-xs sm:text-sm font-bold tracking-[0.26em] text-gold-400 mt-1.5">TAXI TRAVEL</span>
              </span>
            </Link>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-ink-300 max-w-xl">
              Your trusted South India chauffeur-driven taxi &amp; tour specialist from Palanganatham, Madurai — operating 24/7 since {SITE.since}.
            </p>
          </div>

          <div className="lg:col-span-5 bg-forest-950/90 border border-forest-800 rounded-2xl p-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-400">24/7 Booking Desk</p>
              <a href={SITE.phoneHref} className="block text-xl sm:text-2xl font-extrabold text-white mt-1 hover:text-gold-300 transition-colors">
                {SITE.phoneDisplay}
              </a>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a href={SITE.phoneHref} className="btn btn-primary !min-h-10 !px-4 !text-xs"><Phone className="w-3.5 h-3.5" /> Call Now</a>
              <a href={SITE.whatsappHref} target="_blank" rel="noreferrer" className="btn btn-whatsapp !min-h-10 !px-4 !text-xs"><MessageCircle className="w-3.5 h-3.5" /> WhatsApp</a>
            </div>
          </div>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400 mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="text-ink-300 hover:text-white transition-colors inline-flex items-center gap-1">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-2">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400 mb-4">Popular Routes &amp; Services</h3>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {POPULAR_ROUTES.map((r) => (
                <li key={r.path}>
                  <Link to={r.path} className="text-ink-300 hover:text-gold-300 transition-colors inline-flex items-center gap-1">
                    {r.label} <ArrowUpRight className="w-3 h-3 opacity-40" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400 mb-4">Head Office</h3>
            <ul className="space-y-3.5 text-sm text-ink-300">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-gold-400 mt-0.5 shrink-0" aria-hidden />
                <address className="not-italic leading-relaxed">
                  {SITE.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
                </address>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4 h-4 text-gold-400 mt-0.5 shrink-0" aria-hidden />
                <a href={`mailto:${SITE.email}`} className="hover:text-white break-all">{SITE.email}</a>
              </li>
              <li className="flex gap-3">
                <Clock className="w-4 h-4 text-gold-400 mt-0.5 shrink-0" aria-hidden />
                <span>Open 24 hours, 7 days</span>
              </li>
              <li className="flex gap-3">
                <Camera className="w-4 h-4 text-gold-400 mt-0.5 shrink-0" aria-hidden />
                <a href={SITE.instagram} target="_blank" rel="noreferrer" className="hover:text-white">@maduraibesttourstravels</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-4 items-center justify-between text-xs text-ink-400">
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
