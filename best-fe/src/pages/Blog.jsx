import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, Search, Sparkles, Compass } from 'lucide-react';
import { PageHero, Reveal } from '../components/ui';
import { BLOG_POSTS, BLOG_CATEGORIES } from '../data/blogData';
import { SITE } from '../data/site';
import HeroBg from '../assets/opt/hero-south-india.webp';

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredPost = BLOG_POSTS[0];

  return (
    <>
      <PageHero
        eyebrow={SITE.name}
        title="South India Travel Guides & Tips"
        intro="Authentic travel insights, route distances, temple darshan guides, and road trip advice curated by our local Madurai dispatch team."
        image={HeroBg}
        crumbs={['Travel Guides']}
      />

      <section className="py-12 sm:py-16 bg-sand-50">
        <div className="container-x">
          {featuredPost && (
            <div className="mb-12">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-gold-600 mb-3 inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-gold-500" /> Featured Travel Guide
              </span>
              <div className="grid lg:grid-cols-12 gap-8 items-center bg-ink-950 text-white rounded-3xl p-6 sm:p-8 border border-white/10 shadow-[var(--shadow-panel)]">
                <div className="lg:col-span-6 rounded-2xl overflow-hidden aspect-[16/10] bg-ink-900">
                  <img
                    src={featuredPost.heroImage}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div>
                    <span className="inline-block px-3 py-1 bg-gold-500 text-white font-mono text-[11px] font-bold uppercase tracking-wider rounded-full mb-4">
                      {featuredPost.category}
                    </span>
                    <h2 className="h-display text-2xl sm:text-3xl text-white mb-3 hover:text-gold-300 transition-colors">
                      <Link to={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
                    </h2>
                    <p className="text-ink-300 text-sm sm:text-base leading-relaxed mb-6">
                      {featuredPost.summary}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs text-ink-300">
                    <span className="flex items-center gap-1.5 font-mono">
                      <Clock className="w-4 h-4 text-gold-400" /> {featuredPost.readTime}
                    </span>
                    <Link to={`/blog/${featuredPost.slug}`} className="btn btn-primary !min-h-9 !text-xs">
                      Read Guide <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Filter Toolbar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-sand-200">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer border ${
                    selectedCategory === cat
                      ? 'bg-forest-700 text-white border-forest-700'
                      : 'bg-white text-ink-700 border-sand-200 hover:border-forest-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-ink-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search travel guides..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="field !pl-10 !min-h-10 !rounded-full !text-xs"
              />
            </div>
          </div>

          {filteredPosts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post, idx) => (
                <Reveal key={post.id} delay={idx * 0.05} className="flex">
                  <article className="card card-hover flex flex-col justify-between overflow-hidden w-full">
                    <div>
                      <Link to={`/blog/${post.slug}`} className="block aspect-[16/10] overflow-hidden bg-sand-100">
                        <img src={post.heroImage} alt={post.title} className="img-zoom w-full h-full object-cover" loading="lazy" />
                      </Link>
                      <div className="p-6">
                        <div className="flex items-center justify-between text-xs text-ink-500 mb-3">
                          <span className="font-mono font-bold text-[10px] uppercase tracking-wider text-forest-700 bg-forest-50 border border-forest-100 px-2.5 py-1 rounded-full">
                            {post.category}
                          </span>
                          <span className="flex items-center gap-1 font-mono text-[11px]">
                            <Clock className="w-3.5 h-3.5 text-gold-600" /> {post.readTime}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-ink-950 text-lg leading-snug hover:text-forest-700 transition-colors">
                          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                        </h3>
                        <p className="mt-2.5 text-xs sm:text-sm text-ink-600 line-clamp-3 leading-relaxed">
                          {post.summary}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-5 pt-3 border-t border-sand-100">
                      <Link to={`/blog/${post.slug}`} className="inline-flex items-center gap-1.5 text-xs font-bold text-forest-700 hover:text-gold-600">
                        Read Travel Guide <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="card p-14 text-center">
              <Compass className="w-12 h-12 text-gold-500 mx-auto mb-3 opacity-80" />
              <h3 className="font-display font-bold text-lg text-ink-950">No travel guides found</h3>
              <p className="text-sm text-ink-600 mt-1">Try searching for a different destination or keyword.</p>
              <button
                type="button"
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                className="mt-4 btn btn-primary !min-h-9 !text-xs"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Blog;
