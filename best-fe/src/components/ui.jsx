import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ArrowRight, ChevronRight, Check } from 'lucide-react';
import { SITE } from '../data/site';
import { useBooking } from '../context/BookingContext';

/**
 * Fade-up on scroll. Content is visible in the server HTML and without JavaScript;
 * only elements that start below the fold are hidden on mount and revealed when seen.
 */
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
            <span className="inline-block w-5 h-[2px] bg-gold-500 rounded-full" aria-hidden />
            {eyebrow}
          </p>
        )}
        <h2 className={`h-display !font-extrabold text-2xl sm:text-3xl lg:text-[2.2rem] mt-2.5 ${light ? 'text-white' : 'text-ink-950'}`}>
          {title}
        </h2>
        {intro && <p className={`mt-3 text-base sm:text-lg ${light ? 'text-forest-100' : 'text-ink-600'}`}>{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/** Small trust badge used on dark banners. */
export function TrustPill({ children }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/8 border border-white/20 backdrop-blur-xs px-3.5 py-1.5 text-xs font-semibold text-sand-100">
      <Check className="w-3.5 h-3.5 text-gold-400" aria-hidden /> {children}
    </span>
  );
}

/** Inner-page editorial split banner: obsidian/emerald grid with framed photo card on right. */
export function PageHero({ eyebrow, title, intro, image, crumbs = [], children, compact = false, pills }) {
  return (
    <section className={`relative isolate overflow-hidden bg-forest-950 bg-dark-grid text-white border-b border-white/10 ${compact ? 'py-12 sm:py-16' : 'py-14 sm:py-20'}`}>
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" aria-hidden />
      <div className="container-x">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="inline-flex flex-wrap items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-forest-100 bg-white/5 border border-white/10 rounded-full px-3.5 py-1.5">
              <li><Link to="/" className="hover:text-gold-300 transition-colors">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c} className="flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 opacity-50" aria-hidden />
                  <span className="text-gold-300 font-bold" aria-current="page">{c}</span>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className={`grid gap-10 items-center ${image && !compact ? 'lg:grid-cols-[1.15fr_0.85fr]' : ''}`}>
          <div className="anim-fade-up">
            {eyebrow && (
              <p className="eyebrow !text-gold-400">
                <span className="inline-block w-5 h-[2px] bg-gold-400 rounded-full" aria-hidden />
                {eyebrow}
              </p>
            )}
            <h1 className={`h-display mt-3 ${compact ? 'text-3xl sm:text-4xl lg:text-5xl' : 'text-3xl sm:text-5xl lg:text-[3.25rem]'}`}>
              {title}
            </h1>
            {intro && <p className="mt-4 text-base sm:text-lg text-forest-100/90 max-w-2xl leading-relaxed">{intro}</p>}
            {pills && <div className="flex flex-wrap gap-2 mt-6">{pills.map((p) => <TrustPill key={p}>{p}</TrustPill>)}</div>}
            {children}
          </div>

          {image && !compact && (
            <div className="relative hidden sm:block anim-fade-up anim-delay-1">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-[var(--shadow-panel)] aspect-[16/10] bg-ink-900">
                <img src={image} alt="" aria-hidden className="w-full h-full object-cover" fetchPriority="high" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-white/90 bg-ink-950/75 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10">
                  <span>{SITE.shortName} · IXM &amp; TN</span>
                  <span className="text-gold-300 font-bold">24/7 ACTIVE</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Closing call-to-action band: Obsidian architectural card with gold border accent. */
export function CtaBand({
  title = 'Ready to travel? We pick up 24/7.',
  text = 'Tell us where you want to go. We confirm the vehicle and fare on a quick call — nothing to pay online.',
  preset,
}) {
  const { openBooking } = useBooking();
  return (
    <section className="py-14 sm:py-20">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-ink-950 bg-dark-grid text-white px-6 py-10 sm:px-12 sm:py-14 border border-white/10 shadow-[var(--shadow-panel)]">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-forest-600 via-gold-400 to-forest-600" aria-hidden />
          <div className="relative grid lg:grid-cols-[1.2fr_auto] gap-8 items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-400 mb-2">Instant Dispatch · {SITE.name}</p>
              <h2 className="h-display text-3xl sm:text-4xl">{title}</h2>
              <p className="mt-3 text-ink-300 text-base sm:text-lg">{text}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button type="button" onClick={() => openBooking(preset)} className="btn btn-primary">
                Book a ride <ArrowRight className="w-4 h-4" />
              </button>
              <a href={SITE.whatsappHref} target="_blank" rel="noreferrer" className="btn btn-whatsapp">
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
              <a href={SITE.phoneHref} className="btn btn-ghost-light">
                <Phone className="w-4 h-4 text-gold-400" /> {SITE.phoneDisplay}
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
