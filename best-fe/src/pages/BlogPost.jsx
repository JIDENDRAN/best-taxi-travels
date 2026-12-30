import { useParams, Link, Navigate } from 'react-router-dom';
import { Phone, MessageCircle, Clock, Calendar, ArrowRight, ChevronRight, Compass, Car } from 'lucide-react';
import { CtaBand } from '../components/ui';
import { BLOG_POSTS } from '../data/blogData';
import { SITE, POPULAR_ROUTES } from '../data/site';
import { useBooking } from '../context/BookingContext';

const BlogPost = () => {
  const { slug } = useParams();
  const { openBooking } = useBooking();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);
  const articleUrl = `https://www.maduraibesttaxitravels.in/blog/${post.slug}`;

  const blogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    image: `https://www.maduraibesttaxitravels.in${post.heroImage}`,
    datePublished: post.publishedDate,
    dateModified: post.publishedDate,
    author: { '@type': 'Organization', name: SITE.name, url: 'https://www.maduraibesttaxitravels.in/' },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      logo: { '@type': 'ImageObject', url: 'https://www.maduraibesttaxitravels.in/logo.jpeg' }
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingSchema) }} />

      <section className="relative isolate overflow-hidden bg-forest-950 bg-dark-grid text-white py-14 sm:py-20 border-b border-white/10">
        {post.heroImage && (
          <img src={post.heroImage} alt={post.title} className="absolute inset-0 -z-10 w-full h-full object-cover opacity-20" fetchPriority="high" />
        )}
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="inline-flex flex-wrap items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-forest-100 bg-white/5 border border-white/10 rounded-full px-3.5 py-1.5">
              <li><Link to="/" className="hover:text-gold-300">Home</Link></li>
              <li className="flex items-center gap-1.5">
                <ChevronRight className="w-3 h-3 opacity-60" aria-hidden />
                <Link to="/blog" className="hover:text-gold-300">Travel Guides</Link>
              </li>
              <li className="flex items-center gap-1.5">
                <ChevronRight className="w-3 h-3 opacity-60" aria-hidden />
                <span className="text-gold-300 font-bold truncate max-w-xs">{post.category}</span>
              </li>
            </ol>
          </nav>

          <h1 className="h-display text-3xl sm:text-4xl lg:text-5xl text-white max-w-4xl leading-tight">{post.title}</h1>

          <div className="flex flex-wrap items-center gap-4 mt-6 text-xs sm:text-sm text-forest-100/90 font-mono">
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-gold-400" /> {post.publishedDate}</span>
            <span>•</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-gold-400" /> {post.readTime}</span>
            <span>•</span>
            <span>By {SITE.name}</span>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-sand-50">
        <div className="container-x grid lg:grid-cols-[1fr_360px] gap-10 lg:gap-14 items-start">
          <article className="card p-6 sm:p-10">
            <div className="p-5 rounded-2xl bg-forest-50 border border-forest-100 text-forest-950 mb-8 leading-relaxed font-medium text-sm sm:text-base">
              {post.summary}
            </div>

            <div className="prose-site" dangerouslySetInnerHTML={{ __html: post.content }} />

            {post.faqs && post.faqs.length > 0 && (
              <div className="mt-12 pt-10 border-t border-sand-200">
                <h2 className="h-display text-2xl text-ink-950 mb-5">Frequently Asked Questions</h2>
                <div className="space-y-3">
                  {post.faqs.map((faq, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-sand-50 border border-sand-200">
                      <h3 className="font-display font-bold text-ink-950 text-base mb-1.5">{faq.q}</h3>
                      <p className="text-sm text-ink-700 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-10 p-5 rounded-2xl bg-sand-50 border border-sand-200 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-ink-950 text-gold-400 flex items-center justify-center font-mono font-bold text-sm shrink-0">
                MBTT
              </div>
              <div>
                <h4 className="font-display font-bold text-ink-950 text-sm">{SITE.name}</h4>
                <p className="text-xs text-ink-600 mt-0.5">
                  Local travel experts and chauffeur coordinators at {SITE.name}, serving South India travellers since {SITE.since}.
                </p>
              </div>
            </div>
          </article>

          <aside className="lg:sticky lg:top-28 space-y-6">
            <div className="rounded-3xl bg-ink-950 text-white p-6 sm:p-7 border border-white/10 shadow-[var(--shadow-panel)]">
              <span className="font-mono text-[11px] uppercase font-bold tracking-widest text-gold-400">Fast Reservation</span>
              <h3 className="h-display text-2xl mt-1">Book Your Cab Today</h3>
              <p className="text-ink-300 text-xs sm:text-sm mt-2">
                Planning this route? Book AC sedans, Innova Crysta, or Tempo Travellers with transparent per-km rates.
              </p>
              <button type="button" onClick={() => openBooking({ destination: post.category })} className="btn btn-primary w-full mt-5">
                Book Cab Now <ArrowRight className="w-4 h-4" />
              </button>
              <div className="grid grid-cols-2 gap-2.5 mt-3">
                <a href={SITE.phoneHref} className="btn btn-ghost-light !min-h-10 !text-xs"><Phone className="w-3.5 h-3.5 text-gold-400" /> Call</a>
                <a href={SITE.whatsappHref} target="_blank" rel="noreferrer" className="btn btn-whatsapp !min-h-10 !text-xs"><MessageCircle className="w-3.5 h-3.5" /> WhatsApp</a>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="font-display font-bold text-base text-ink-950 flex items-center gap-2 mb-4">
                <Car className="w-4 h-4 text-gold-600" /> Popular Taxi Routes
              </h3>
              <ul className="space-y-2 text-xs font-semibold">
                {POPULAR_ROUTES.slice(0, 6).map((r) => (
                  <li key={r.path}>
                    <Link to={r.path} className="flex items-center justify-between py-2 border-b border-sand-100 text-ink-700 hover:text-forest-700">
                      <span>{r.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-gold-600" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {relatedPosts.length > 0 && (
              <div className="card p-6">
                <h3 className="font-display font-bold text-base text-ink-950 flex items-center gap-2 mb-4">
                  <Compass className="w-4 h-4 text-gold-600" /> More Guides
                </h3>
                <ul className="space-y-3 text-xs">
                  {relatedPosts.map((rp) => (
                    <li key={rp.id}>
                      <Link to={`/blog/${rp.slug}`} className="font-bold text-ink-800 hover:text-forest-700 block">
                        {rp.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      <CtaBand />
    </>
  );
};

export default BlogPost;
