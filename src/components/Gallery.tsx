import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Sparkles } from 'lucide-react';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'wedding' | 'pyro' | 'stage' | 'celebration'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 'g1',
      title: 'Royal Couple Symmetrical Cold Pyro Arch',
      category: 'pyro',
      imageUrl: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=1200',
      description: 'Symmetrical cold-fire sparklers synchronized perfectly during the royal couple\'s entrance pathway.'
    },
    {
      id: 'g2',
      title: 'Bridal Entry Dazzling Sparkular Pathway',
      category: 'wedding',
      imageUrl: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=1200',
      description: 'Gorgeous revolving Sparkular machines creating a romantic golden lane of safe sparks for the bride.'
    },
    {
      id: 'g3',
      title: 'Sangeet Night Concert Laser Light Setup',
      category: 'stage',
      imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=1200',
      description: 'Stunning 3D laser scanners and beam configurations dynamically lighting up the sangeet stage.'
    },
    {
      id: 'g5',
      title: 'Magical Dancing In The Clouds Heavy Fog',
      category: 'stage',
      imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=1200',
      description: 'Dense dry ice sinking heavy smoke creating a dreamy, cloud-like atmosphere on the dance floor.'
    },
    {
      id: 'g6',
      title: 'Traditional Indian Haldi Ceremony Celebration',
      category: 'celebration',
      imageUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1200',
      description: 'Vibrant yellow marigold petal showers and grand celebratory setups for the royal Haldi ceremony.'
    },
    {
      id: 'g7',
      title: 'VVIP Reception Gate Welcome Pyro Archway',
      category: 'wedding',
      imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
      description: 'Grand luxury reception entry gate decorated with warm premium lighting and tall cold-pyro pillars.'
    },
    {
      id: 'g8',
      title: 'Anniversary Celebration Confetti Rainfall',
      category: 'celebration',
      imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=1200',
      description: 'Metallic gold and silver confetti stream showers fired during the milestone celebratory moment.'
    },
    {
      id: 'g9',
      title: 'Sangeet Stage Ultra-HD LED Wall Screen',
      category: 'stage',
      imageUrl: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&q=80&w=1200',
      description: 'P2.5 high-brightness backdrop screens looping beautiful custom wedding animations.'
    }
  ];

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  const openLightbox = (id: string) => {
    const globalIdx = galleryItems.findIndex(item => item.id === id);
    if (globalIdx !== -1) {
      setLightboxIndex(globalIdx);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % galleryItems.length);
    }
  };

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + galleryItems.length) % galleryItems.length);
    }
  };

  return (
    <section id="gallery" className="relative py-24 bg-luxury-black overflow-hidden border-t border-gold-500/10">
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold-900/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-400 block mb-2">Our Event Portfolio</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
            Visual Gallery of <br />
            <span className="gold-text-gradient gold-text-glow">Our Royal Moments</span>
          </h2>
          <div className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mt-5" />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12 max-w-2xl mx-auto">
          {[
            { id: 'all', label: 'All Photos' },
            { id: 'wedding', label: 'Royal Entries' },
            { id: 'pyro', label: 'Pyro & Sparkulars' },
            { id: 'stage', label: 'Stage & Laser' },
            { id: 'celebration', label: 'Vibrant Celebrations' }
          ].map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id as any)}
              className={`px-4 py-2 rounded text-[10px] uppercase tracking-wider font-semibold transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-gold-500 text-luxury-black font-bold shadow-lg shadow-gold-500/10'
                  : 'bg-luxury-card text-gray-400 border border-gold-500/5 hover:text-gold-300 hover:border-gold-500/20'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* True Masonry Portfolio with responsive dynamic heights */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item, idx) => {
            // Assign varying heights for a beautiful, responsive masonry effect
            const heights = [
              'h-[240px] sm:h-[320px]', 
              'h-[280px] sm:h-[440px]', 
              'h-[250px] sm:h-[360px]', 
              'h-[300px] sm:h-[480px]', 
              'h-[220px] sm:h-[300px]', 
              'h-[260px] sm:h-[400px]', 
              'h-[250px] sm:h-[380px]', 
              'h-[280px] sm:h-[460px]'
            ];
            const heightClass = heights[idx % heights.length];
            return (
              <div
                key={item.id}
                onClick={() => openLightbox(item.id)}
                className={`break-inside-avoid mb-6 group relative ${heightClass} rounded-xl overflow-hidden border border-gold-500/10 cursor-pointer shadow-xl bg-luxury-dark`}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-750 ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Glass overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300 flex flex-col justify-end p-6" />
                
                {/* Content visible on hover */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="p-1 rounded bg-gold-500 text-luxury-black">
                      <Sparkles className="w-3 h-3" />
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-gold-300">
                      {item.category === 'wedding' ? 'Royal Entry' : item.category === 'pyro' ? 'Pyrotechnic' : item.category === 'stage' ? 'Stage FX' : 'Celebration'}
                    </span>
                  </div>
                  <h3 className="font-display text-sm sm:text-base font-bold text-white uppercase tracking-wide line-clamp-1 group-hover:text-gold-200 transition-colors">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-gray-400 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mt-2">
                    {item.description}
                  </p>
                  <div className="absolute top-4 right-4 p-2 rounded-full bg-luxury-black/75 border border-gold-500/20 text-gold-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-luxury-black/98 backdrop-blur-md flex flex-col items-center justify-center p-4 select-none"
          onClick={closeLightbox}
        >
          {/* Top Info Bar */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-10 px-4">
            <span className="font-mono text-xs uppercase tracking-widest text-gold-400">
              Moments Showcase ({lightboxIndex + 1} / {galleryItems.length})
            </span>
            <button
              onClick={closeLightbox}
              className="p-2 rounded-full bg-luxury-card/80 border border-gold-500/20 text-gold-400 hover:text-white hover:border-gold-400 transition-all cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Controls */}
          <button
            onClick={showPrev}
            className="absolute left-4 md:left-8 p-3 rounded-full bg-luxury-card/60 border border-gold-500/10 text-gold-400 hover:text-white hover:border-gold-400 transition-all z-20 cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={showNext}
            className="absolute right-4 md:right-8 p-3 rounded-full bg-luxury-card/60 border border-gold-500/10 text-gold-400 hover:text-white hover:border-gold-400 transition-all z-20 cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Main Showcase Image Container */}
          <div className="max-w-4xl max-h-[70vh] relative p-1 rounded-lg bg-gradient-to-br from-gold-600/30 via-transparent to-gold-900/30 border border-gold-500/20 overflow-hidden shadow-2xl">
            <img
              src={galleryItems[lightboxIndex].imageUrl}
              alt={galleryItems[lightboxIndex].title}
              className="max-w-full max-h-[68vh] object-contain rounded"
              onClick={(e) => e.stopPropagation()}
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Image Caption Bottom */}
          <div
            className="max-w-2xl text-center mt-6 text-white px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="font-display text-lg sm:text-xl font-bold uppercase tracking-wider text-gold-300">
              {galleryItems[lightboxIndex].title}
            </h4>
            <p className="font-sans text-xs sm:text-sm text-gray-400 mt-2 leading-relaxed">
              {galleryItems[lightboxIndex].description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
