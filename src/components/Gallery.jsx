import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Maximize2, X } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import SectionHeader from './SectionHeader';

const GRADIENTS = [
  'from-crimson-neon/25 via-charcoal to-void',
  'from-rose-900/35 via-obsidian to-void',
  'from-red-950/50 via-surface to-void',
  'from-crimson-deep/40 via-charcoal to-void',
  'from-neutral-900 via-crimson-deep/20 to-void',
  'from-crimson-neon/20 via-obsidian to-void',
];

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section id="gallery" className="relative z-10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          number="09"
          eyebrow="Visual Archive"
          title="Event"
          highlight="Gallery"
          description="Highlights and memories from past editions. Swap placeholder cards with real event photography inside eventConfig.gallery."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {eventConfig.gallery.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem({ ...item, idx })}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.05 }}
              className="glass-panel clip-corner-sm group relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden text-left transition-all duration-300 hover:border-crimson-neon/50"
            >
              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${
                    GRADIENTS[idx % GRADIENTS.length]
                  } cyber-grid-bg`}
                >
                  <div className="flex h-full w-full flex-col items-center justify-center pb-8 text-crimson-neon/35 transition-transform duration-300 group-hover:scale-105">
                    <Camera className="h-9 w-9" />
                    <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.25em]">
                      Photo Slot {item.id}
                    </span>
                  </div>
                </div>
              )}

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-void/95 via-void/30 to-transparent" />

              {/* Top Tag */}
              <div className="relative z-10 flex items-center justify-between p-4">
                <span className="rounded border border-crimson-neon/35 bg-void/75 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-crimson-glow backdrop-blur-sm">
                  {item.tag}
                </span>
                <span className="rounded bg-void/70 p-1.5 text-white/70 opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>

              {/* Bottom Caption */}
              <div className="relative z-10 p-4">
                <h3 className="font-heading text-sm font-bold uppercase tracking-wide text-white sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-0.5 line-clamp-1 text-xs text-muted">{item.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div
            className="fixed inset-0 z-[95] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="glass-panel-red clip-corner relative z-10 w-full max-w-3xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close gallery preview"
                className="absolute right-4 top-4 z-20 rounded border border-white/15 bg-void/80 p-2 text-white hover:border-crimson-neon hover:text-crimson-glow"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/9] w-full bg-void">
                {selectedItem.imageUrl ? (
                  <img
                    src={selectedItem.imageUrl}
                    alt={selectedItem.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${
                      GRADIENTS[selectedItem.idx % GRADIENTS.length]
                    } cyber-grid-bg text-crimson-neon/50`}
                  >
                    <Camera className="h-14 w-14" />
                    <span className="mt-3 font-mono text-xs uppercase tracking-[0.25em]">
                      Placeholder Media — {selectedItem.id}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-5 sm:p-6">
                <span className="font-mono text-[11px] uppercase tracking-widest text-crimson-glow">
                  {selectedItem.tag} // {selectedItem.id}
                </span>
                <h3 className="mt-1 font-display text-lg font-bold uppercase text-white sm:text-xl">
                  {selectedItem.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{selectedItem.caption}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
