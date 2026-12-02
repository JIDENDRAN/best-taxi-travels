import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import Hero from '../assets/opt/thirumalai-wide.webp';
import G1 from '../assets/opt/gallery-1.webp';
import G2 from '../assets/opt/gallery-2.webp';
import G3 from '../assets/opt/gallery-3.webp';
import G4 from '../assets/opt/gallery-4.webp';
import G5 from '../assets/opt/gallery-5.webp';
import G6 from '../assets/opt/gallery-6.webp';
import G7 from '../assets/opt/gallery-7.webp';
import G8 from '../assets/opt/gallery-8.webp';
import Meenakshi from '../assets/opt/meenakshi.webp';
import Rameswaram from '../assets/opt/rameswaram.webp';
import RameswaramSunset from '../assets/opt/rameswaram-sunset.webp';
import Kodaikanal from '../assets/opt/kodaikanal.webp';
import Munnar from '../assets/opt/munnar.webp';
import Ooty from '../assets/opt/ooty.webp';
import Thanjavur from '../assets/opt/thanjavur.webp';
import Alleppey from '../assets/opt/alleppey.webp';
import Athirapilly from '../assets/opt/athirapilly.webp';
import Cochin from '../assets/opt/cochin.webp';
import Trivandrum from '../assets/opt/trivandrum.webp';
import MaduraiAerial from '../assets/opt/madurai-aerial.webp';
import { CtaBand, PageHero } from '../components/ui';

const PLACES = [
  { src: G8, title: 'Meenakshi Amman Temple from above', place: 'Madurai', category: 'madurai' },
  { src: G7, title: 'Vandiyur Mariamman Teppakulam', place: 'Madurai', category: 'madurai' },
  { src: G2, title: 'Thirumalai Nayakkar Mahal', place: 'Madurai', category: 'madurai' },
  { src: G3, title: 'Gandhi Memorial Museum', place: 'Madurai', category: 'madurai' },
  { src: MaduraiAerial, title: 'Madurai Heritage City Skyline', place: 'Madurai', category: 'madurai' },
  { src: Kodaikanal, title: 'Misty Lake and Pine Valleys', place: 'Kodaikanal', category: 'hills' },
  { src: Munnar, title: 'Rolling Tea Estates and Mountain Vistas', place: 'Munnar', category: 'hills' },
  { src: Ooty, title: 'Nilgiri Mountain Ranges and Hills', place: 'Ooty', category: 'hills' },
  { src: G1, title: 'Vivekananda Rock & Thiruvalluvar Statue', place: 'Kanyakumari', category: 'heritage' },
  { src: Rameswaram, title: 'Island Temple & Pamban Sea Bridge', place: 'Rameswaram', category: 'heritage' },
  { src: RameswaramSunset, title: 'Rameswaram Sacred Coastline at Sunset', place: 'Rameswaram', category: 'heritage' },
  { src: Thanjavur, title: 'Brihadeeswarar Temple (Big Temple)', place: 'Thanjavur', category: 'heritage' },
  { src: Trivandrum, title: 'Sree Padmanabhaswamy Temple', place: 'Trivandrum', category: 'heritage' },
  { src: Alleppey, title: 'Traditional Houseboat Cruise', place: 'Alleppey', category: 'kerala' },
  { src: Athirapilly, title: 'Grand Athirappilly Waterfalls', place: 'Kerala', category: 'kerala' },
  { src: Cochin, title: 'Historic Chinese Fishing Nets and Coast', place: 'Cochin', category: 'kerala' },
  { src: G5, title: 'Scenic Dam and Reservoir Views', place: 'Tamil Nadu', category: 'nature' },
  { src: G6, title: 'Hillside Temple and Sacred Water Tank', place: 'Tamil Nadu', category: 'heritage' },
  { src: G4, title: 'Lush Botanical Gardens at Golden Hour', place: 'Tamil Nadu', category: 'nature' },
  { src: Meenakshi, title: 'Meenakshi Temple Gopurams at Dusk', place: 'Madurai', category: 'madurai' },
];

const TABS = [
  { id: 'all', label: 'All Places' },
  { id: 'madurai', label: 'Madurai' },
  { id: 'hills', label: 'Hill Stations' },
  { id: 'heritage', label: 'Temples & Heritage' },
  { id: 'kerala', label: 'Kerala & Nature' },
];

const Gallery = () => {
  const [tab, setTab] = useState('all');
  const [index, setIndex] = useState(null);

  const items = useMemo(() => {
    if (tab === 'all') return PLACES;
    if (tab === 'kerala') return PLACES.filter((p) => p.category === 'kerala' || p.category === 'nature');
    return PLACES.filter((p) => p.category === tab);
  }, [tab]);

  const handleTabChange = (tabId) => {
    setTab(tabId);
    setIndex(null);
  };

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [index, close, step]);

  return (
    <>
      <PageHero
        eyebrow="Photo Gallery"
        title="Destinations Across South India"
        intro="Temples, misty mountain roads, and coastal horizons we drive guests to every day."
        image={Hero}
        crumbs={['Gallery']}
      />

      <section className="py-12 sm:py-16 bg-sand-50">
        <div className="container-x">
          <div className="flex flex-wrap gap-2 mb-10">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => handleTabChange(t.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border cursor-pointer transition-all ${
                  tab === t.id ? 'bg-ink-950 text-gold-300 border-ink-950' : 'bg-white text-ink-700 border-sand-200 hover:border-forest-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {items.map((item, i) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setIndex(i)}
                className="group relative w-full block rounded-2xl overflow-hidden bg-ink-950 border border-sand-200 break-inside-avoid cursor-pointer text-left"
              >
                <img src={item.src} alt={item.title} loading="lazy" className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/15 backdrop-blur-md text-white grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-gold-300">{item.place}</span>
                  <p className="font-display font-bold text-sm sm:text-base leading-snug mt-0.5">{item.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {index !== null && items[index] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-ink-950/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={close}
          >
            <button onClick={close} className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 text-white grid place-items-center hover:bg-white/20 cursor-pointer" aria-label="Close">
              <X className="w-5 h-5" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/10 text-white grid place-items-center hover:bg-white/20 cursor-pointer" aria-label="Previous">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
              <img src={items[index].src} alt={items[index].title} className="w-full max-h-[80vh] object-contain rounded-2xl" />
              <div className="text-center text-white mt-4">
                <p className="font-mono text-xs uppercase tracking-widest text-gold-400">{items[index].place}</p>
                <p className="font-display font-bold text-lg mt-1">{items[index].title}</p>
              </div>
            </div>
            <button onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/10 text-white grid place-items-center hover:bg-white/20 cursor-pointer" aria-label="Next">
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <CtaBand />
    </>
  );
};

export default Gallery;
