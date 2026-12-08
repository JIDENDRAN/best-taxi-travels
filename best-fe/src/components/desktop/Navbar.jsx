import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Phone, Menu, X, ArrowRight, MessageCircle, ShieldCheck, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '../../assets/brand_logo.jpg';
import { NAV_LINKS, SITE } from '../../data/site';
import { useBooking } from '../../context/BookingContext';

function Brand({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-3 shrink-0 group" aria-label={`${SITE.name} — home`}>
      <div className={`p-0.5 rounded-full border transition-transform duration-200 group-hover:scale-105 ${light ? 'bg-white border-white/30' : 'bg-white border-gold-300 shadow-xs'}`}>
        <img
          src={Logo}
          alt={SITE.name}
          className="h-10 sm:h-11 w-10 sm:w-11 object-contain rounded-full"
        />
      </div>
      <span className="leading-none">
        <span className={`block font-display font-bold text-[1.15rem] sm:text-[1.28rem] tracking-tight ${light ? 'text-white' : 'text-ink-950'}`}>
          MADURAI BEST
        </span>
        <span className={`block text-[9px] sm:text-[10px] font-bold tracking-[0.22em] mt-1 ${light ? 'text-gold-300' : 'text-ink-500'}`}>
          TAXI TRAVEL
        </span>
      </span>
    </Link>
  );
}

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      {/* Top Terracotta Dispatch Bar */}
      <div className="bg-forest-800 text-white text-[11px] font-semibold tracking-[0.14em] uppercase">
        <div className="container-x h-9 flex items-center justify-between gap-4">
          <span className="truncate">VANAKKAM · OPEN 24/7 · PALANGANATHAM, MADURAI</span>
          <div className="flex items-center gap-5 shrink-0">
            <a href={SITE.whatsappHref} target="_blank" rel="noreferrer" className="hidden sm:inline-flex items-center gap-1.5 text-gold-300 hover:text-white transition-colors">
              WhatsApp Desk
            </a>
            <a href={SITE.phoneHref} className="hover:text-gold-300 transition-colors">
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Warm Cream Sticky Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-sand-50/95 backdrop-blur-md shadow-[0_8px_28px_-14px_rgb(50_30_22/0.18)] border-b border-sand-200' : 'bg-sand-50 border-b border-sand-200/80'}`}>
        <div className="container-x flex items-center justify-between gap-4 h-[74px] lg:h-[80px]">
          <Brand />

          <nav className="hidden lg:flex items-center gap-6" aria-label="Main">
            {NAV_LINKS.filter((l) => l.header !== false).map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `relative py-2 text-[0.9rem] transition-colors ${
                    isActive
                      ? 'font-bold text-forest-700 after:absolute after:left-0 after:right-0 after:bottom-0.5 after:h-[2px] after:bg-forest-600 after:rounded-full'
                      : 'font-medium text-ink-800 hover:text-forest-600'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => openBooking()}
              className="btn btn-primary !min-h-10 !px-5 !text-sm hidden sm:inline-flex"
            >
              Book Your Journey
            </button>
            <Link
              to="/admin/dashboard"
              className="w-10 h-10 hidden sm:grid place-items-center rounded-full border border-sand-200 bg-white text-ink-500 hover:text-forest-700 hover:border-forest-600 transition-colors"
              title="Admin Portal"
              aria-label="Admin Portal"
            >
              <ShieldCheck className="w-4 h-4" />
            </Link>
            <button
              type="button"
              className="lg:hidden w-11 h-11 grid place-items-center rounded-full bg-forest-800 text-white cursor-pointer"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-ink-950/60 backdrop-blur-xs lg:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              id="mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 right-0 z-[70] w-[min(90vw,390px)] bg-sand-50 flex flex-col lg:hidden border-l border-sand-200"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
            >
              <div className="flex items-center justify-between px-5 h-[76px] bg-forest-800 text-white">
                <Brand light />
                <button
                  onClick={() => setOpen(false)}
                  className="w-10 h-10 grid place-items-center rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5" aria-label="Mobile">
                {NAV_LINKS.filter((l) => l.path !== '/admin/dashboard').map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    end={link.path === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                        isActive
                          ? 'bg-forest-800 text-white'
                          : 'bg-white text-ink-800 border border-sand-200 hover:border-forest-600'
                      }`
                    }
                  >
                    {link.name} <ArrowRight className="w-4 h-4 opacity-60" aria-hidden />
                  </NavLink>
                ))}

                <div className="pt-3 mt-3 border-t border-sand-200">
                  <NavLink
                    to="/admin/dashboard"
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                        isActive ? 'bg-forest-800 text-white' : 'bg-sand-100 text-ink-800 hover:bg-sand-200'
                      }`
                    }
                  >
                    <span className="flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-forest-700" />
                      <span>Admin Portal</span>
                    </span>
                    <ArrowRight className="w-4 h-4 opacity-50" aria-hidden />
                  </NavLink>
                </div>
              </nav>

              <div className="p-5 border-t border-sand-200 space-y-2.5 bg-white">
                <button
                  type="button"
                  onClick={() => { setOpen(false); openBooking(); }}
                  className="btn btn-primary w-full"
                >
                  Book Your Journey <ArrowRight className="w-4 h-4" />
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <a href={SITE.phoneHref} className="btn btn-outline !text-sm"><Phone className="w-4 h-4" /> Call</a>
                  <a href={SITE.whatsappHref} target="_blank" rel="noreferrer" className="btn btn-whatsapp !text-sm"><MessageCircle className="w-4 h-4" /> WhatsApp</a>
                </div>
                <p className="text-xs text-ink-500 text-center pt-1 flex items-center justify-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-forest-600" aria-hidden /> Palanganatham, Madurai · Open 24/7
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
