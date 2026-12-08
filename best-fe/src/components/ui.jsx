import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ArrowRight, ChevronRight, Check } from 'lucide-react';
import { SITE } from '../data/site';
import { useBooking } from '../context/BookingContext';

export function Reveal({ as: Tag = 'div', delay = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return undefined;

    el.classList.add('reveal-armed');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('reveal-in');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={className} style={{ ...style, '--reveal-delay': `${delay}s` }} {...rest}>
      {children}
    </Tag>
  );
}

export function SectionHeading({ eyebrow, title, intro, action, light = false, align = 'left', className = '' }) {
  const centered = align === 'center';
  return (
    <div className={`flex flex-col gap-4 mb-10 ${centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'} ${className}`}>
      <div className="max-w-2xl">
        {eyebrow && (
          <p className={`eyebrow ${light ? '!text-gold-300' : ''}`}>
            {eyebrow}
          </p>
        )}
        <h2 className={`h-display text-3xl sm:text-4xl lg:text-[2.5rem] mt-2 ${light ? 'text-white' : 'text-ink-950'}`}>
          {title}
        </h2>
        {intro && <p className={`mt-3 text-base sm:text-lg ${light ? 'text-sand-200/85' : 'text-ink-600'}`}>{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function TrustPill({ children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 border border-gold-300/60 px-3.5 py-1.5 text-xs font-semibold text-ink-800">
      <Check className="w-3.5 h-3.5 text-forest-700" aria-hidden /> {children}
    </span>
  );
}

/** Inner-page Tamil Heritage Warm Cream Split Hero with Arched Photo Frame. */
export function PageHero({ eyebrow, title, intro, image, crumbs = [], children, compact = false, pills }) {
  return (
    <section className={`relative isolate overflow-hidden bg-sand-50 bg-editorial-grid border-b border-sand-200 ${compact ? 'py-12 sm:py-16' : 'py-14 sm:py-20'}`}>
      <div className="container-x">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="inline-flex flex-wrap items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-600 bg-white border border-sand-200 rounded-full px-3.5 py-1.5 shadow-2xs">
              <li><Link to="/" className="hover:text-forest-700 transition-colors">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c} className="flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 opacity-50" aria-hidden />
                  <span className="text-forest-700 font-bold" aria-current="page">{c}</span>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className={`grid gap-10 items-center ${image && !compact ? 'lg:grid-cols-[1.15fr_0.85fr]' : ''}`}>
          <div className="anim-fade-up">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className={`h-display text-ink-950 mt-3 ${compact ? 'text-3xl sm:text-4xl lg:text-5xl' : 'text-4xl sm:text-5xl lg:text-[3.4rem]'}`}>
              {title}
            </h1>
            {intro && <p className="mt-4 text-base sm:text-lg text-ink-700 max-w-2xl leading-relaxed">{intro}</p>}
            {pills && <div className="flex flex-wrap gap-2 mt-6">{pills.map((p) => <TrustPill key={p}>{p}</TrustPill>)}</div>}
            {children}
          </div>

          {image && !compact && (
            <div className="relative hidden sm:flex justify-end anim-fade-up anim-delay-1">
              <div className="relative w-full max-w-[420px]">
                <div className="rounded-t-full rounded-b-2xl overflow-hidden border-4 border-white shadow-[var(--shadow-panel)] aspect-[4/3] bg-sand-100">
                  <img src={image} alt="" aria-hidden className="w-full h-full object-cover" fetchPriority="high" />
                </div>
                <div className="absolute -top-4 -left-4 w-24 h-24 rounded-full bg-gold-500 text-white border-2 border-dashed border-white/80 shadow-lg flex flex-col items-center justify-center text-center leading-tight p-2 rotate-[-8deg]">
                  <span className="font-display italic text-xs font-bold">Blessed</span>
                  <span className="font-display text-xs font-bold">Journeys</span>
                  <span className="text-[10px] font-bold tracking-wider mt-0.5">24/7</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Closing call-to-action band in deep terracotta. */
export function CtaBand({
  title = 'Ready to travel? We pick up 24/7.',
  text = 'Tell us where you want to go. We confirm the vehicle and fare on a quick call — nothing to pay online.',
  preset,
}) {
  const { openBooking } = useBooking();
  return (
    <section className="py-14 sm:py-20">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-forest-800 bg-dark-grid text-white px-6 py-10 sm:px-12 sm:py-14 border border-gold-400/25 shadow-[var(--shadow-panel)]">
          <div className="relative grid lg:grid-cols-[1.2fr_auto] gap-8 items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300 mb-2">Vanakkam · {SITE.name}</p>
              <h2 className="h-display text-3xl sm:text-4xl text-white">{title}</h2>
              <p className="mt-3 text-sand-100/90 text-base sm:text-lg">{text}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button type="button" onClick={() => openBooking(preset)} className="btn bg-white text-forest-800 hover:bg-gold-100 font-bold">
                Book Your Journey <ArrowRight className="w-4 h-4" />
              </button>
              <a href={SITE.whatsappHref} target="_blank" rel="noreferrer" className="btn btn-whatsapp">
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
              <a href={SITE.phoneHref} className="btn btn-ghost-light">
                <Phone className="w-4 h-4 text-gold-300" /> {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ArrowLink({ to, children }) {
  return (
    <Link to={to} className="btn btn-outline">
      {children} <ArrowRight className="w-4 h-4" aria-hidden />
    </Link>
  );
}

export function Skeleton({ className = '' }) {
  return <div className={`animate-pulse bg-sand-200/80 rounded-2xl ${className}`} />;
}
