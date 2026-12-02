import { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Clock, Send, CheckCircle2, Loader2, ArrowUpRight } from 'lucide-react';
import API_BASE_URL from '../apiConfig';
import Hero from '../assets/opt/rameswaram-sunset.webp';
import { SITE } from '../data/site';
import { PageHero } from '../components/ui';

const EMPTY = { name: '', phone: '', email: '', subject: '', message: '' };

const validate = (f) => {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'Enter your name';
  const digits = f.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) e.phone = 'Enter a valid mobile number';
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Enter a valid email address';
  if (f.message.trim().length < 5) e.message = 'Tell us a little about your trip';
  return e;
};

const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: undefined });
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setStatus('sending');
    try {
      const res = await fetch(`${API_BASE_URL}/api/contacts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          message: form.subject.trim() ? `[${form.subject.trim()}] ${form.message.trim()}` : form.message.trim(),
        }),
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('sent');
      setForm(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  const field = (name) => ({
    id: `ct-${name}`,
    name,
    value: form[name],
    onChange,
    'aria-invalid': errors[name] ? 'true' : 'false',
    'aria-describedby': errors[name] ? `ct-${name}-err` : undefined,
  });
  const err = (name) => (errors[name] ? <p id={`ct-${name}-err`} className="field-error" role="alert">{errors[name]}</p> : null);

  const channels = [
    { icon: Phone, label: 'Call 24/7', value: SITE.phoneDisplay, href: SITE.phoneHref, tone: 'bg-forest-700 text-gold-300' },
    { icon: MessageCircle, label: 'WhatsApp Desk', value: 'Instant chat & fare quote', href: SITE.whatsappHref, external: true, tone: 'bg-leaf-500 text-white' },
    { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}`, tone: 'bg-ink-950 text-white' },
  ];

  return (
    <>
      <PageHero
        eyebrow={`${SITE.name} — 24/7 Booking Desk`}
        title="Contact Us & Book a Taxi"
        intro="Instant cab quotes, advance taxi booking, airport transfers, and outstation trips across South India."
        image={Hero}
        crumbs={['Contact']}
      />

      {/* Quick Channels */}
      <section className="border-b border-sand-200 bg-white">
        <div className="container-x grid md:grid-cols-3 gap-4 py-8">
          {channels.map((c) => (
            <a key={c.label} href={c.href} {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})} className="group card card-hover p-5 flex items-center gap-4">
              <span className={`w-12 h-12 grid place-items-center rounded-2xl shrink-0 ${c.tone}`}>
                <c.icon className="w-5 h-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-ink-500">{c.label}</span>
                <span className="block font-display font-bold text-ink-950 break-all mt-0.5">{c.value}</span>
              </span>
              <ArrowUpRight className="w-5 h-5 shrink-0 text-gold-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </a>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-sand-50">
        <div className="container-x grid lg:grid-cols-[1fr_1.35fr] gap-10 lg:gap-14 items-start">
          {/* Dark Obsidian Dispatch Info Card */}
          <div className="lg:sticky lg:top-28 rounded-3xl bg-ink-950 text-white p-7 sm:p-9 border border-white/10 shadow-[var(--shadow-panel)]">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-400">Direct Taxi Dispatch</p>
            <h2 className="h-display text-2xl sm:text-3xl mt-2">Palanganatham Head Office</h2>
            <p className="text-ink-300 mt-3 text-sm leading-relaxed">
              Need an early morning Madurai Airport (IXM) cab, railway station pickup, local temple sightseeing, or outstation tour? Reach our desk anytime.
            </p>

            <div className="mt-8 space-y-5 pt-6 border-t border-white/10 text-sm">
              <div className="flex gap-3.5">
                <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" aria-hidden />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-400">Address</p>
                  <address className="not-italic text-sand-100 mt-1 leading-relaxed">
                    {SITE.addressLines.map((l) => <span key={l} className="block">{l}</span>)}
                  </address>
                </div>
              </div>
              <div className="flex gap-3.5">
                <Clock className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" aria-hidden />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-400">Hours</p>
                  <p className="text-sand-100 mt-1">Open 24 hours, 7 days a week</p>
                </div>
              </div>
              <div className="flex gap-3.5">
                <Phone className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" aria-hidden />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink-400">24/7 Helpline</p>
                  <a href={SITE.phoneHref} className="font-mono font-bold text-lg text-gold-300 hover:underline mt-0.5 block">
                    {SITE.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="card p-6 sm:p-10">
            <p className="eyebrow">Send a Message</p>
            <h2 className="h-display text-2xl sm:text-3xl text-ink-950 mt-2">Request a Callback or Fare Quote</h2>
            <p className="text-sm text-ink-600 mt-1">We typically reply within 10 minutes.</p>

            {status === 'sent' ? (
              <div className="mt-8 p-6 rounded-2xl bg-forest-50 border border-forest-100 text-center">
                <CheckCircle2 className="w-10 h-10 text-forest-700 mx-auto" />
                <h3 className="font-display font-bold text-xl text-ink-950 mt-3">Message Received!</h3>
                <p className="text-sm text-ink-600 mt-1">Our Madurai dispatch team will call or WhatsApp you shortly.</p>
                <button type="button" onClick={() => setStatus('idle')} className="btn btn-outline mt-5">Send Another Inquiry</button>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-7 space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ct-name" className="field-label">Full Name *</label>
                    <input {...field('name')} className="field" placeholder="Your name" />
                    {err('name')}
                  </div>
                  <div>
                    <label htmlFor="ct-phone" className="field-label">Mobile / WhatsApp Number *</label>
                    <input {...field('phone')} type="tel" className="field" placeholder="+91 98765 43210" />
                    {err('phone')}
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ct-email" className="field-label">Email (optional)</label>
                    <input {...field('email')} type="email" className="field" placeholder="you@example.com" />
                    {err('email')}
                  </div>
                  <div>
                    <label htmlFor="ct-subject" className="field-label">Trip Type / Route</label>
                    <input {...field('subject')} className="field" placeholder="e.g. Madurai to Rameswaram" />
                  </div>
                </div>
                <div>
                  <label htmlFor="ct-message" className="field-label">Trip Details *</label>
                  <textarea {...field('message')} rows={4} className="field !py-3" placeholder="Pickup date, number of passengers, places you want to visit..." />
                  {err('message')}
                </div>

                {status === 'error' && (
                  <p className="text-sm font-semibold text-signal-red" role="alert">
                    Could not submit online right now. Please call {SITE.phoneDisplay} or message us on WhatsApp.
                  </p>
                )}

                <button type="submit" disabled={status === 'sending'} className="btn btn-primary w-full sm:w-auto">
                  {status === 'sending' ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</> : <><Send className="w-4 h-4" /> Send Inquiry</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
