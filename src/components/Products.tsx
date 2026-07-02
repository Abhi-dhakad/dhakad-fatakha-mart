import React from 'react';
import { 
  Sparkles, 
  Flame, 
  Zap, 
  Star, 
  Award, 
  AlertCircle, 
  MessageSquare, 
  CalendarCheck,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

interface ProductsProps {
  ownerPhone: string;
}

export default function Products({ ownerPhone }: ProductsProps) {
  const productsData = [
    {
      id: '288-sky-shot',
      name: '288 Royal Sky Shot',
      shotsCount: 288,
      description: 'The ultimate emperor of the night sky, featuring continuous gold flower brocades and whistling silver tails.',
      features: [
        '3-Minute continuous sequence',
        'Max altitude: 180 feet',
        'Double-layered gold willow patterns'
      ],
      priceRange: 'Premium Segment',
      icon: Award,
      color: 'from-amber-500 to-gold-400'
    },
    {
      id: '240-sky-shot',
      name: '240 Celebration Sky Shot',
      shotsCount: 240,
      description: 'A spectacular celebratory block firing double-layered colorful crackles and multi-break peony bursts.',
      features: [
        '2.5-Minute grand sequence',
        'Max altitude: 160 feet',
        'Perfect for wedding climax'
      ],
      priceRange: 'Luxury Segment',
      icon: Flame,
      color: 'from-orange-500 to-amber-400'
    },
    {
      id: '120-sky-shot',
      name: '120 Deluxe Grand Shot',
      shotsCount: 120,
      description: 'Provides a highly intense, rapid-fire sequence of whistling comets exploding into glittering gold palms.',
      features: [
        '1.5-Minute rapid-fire speed',
        'Max altitude: 140 feet',
        'Glittering titanium gold breaks'
      ],
      priceRange: 'Classic Segment',
      icon: Sparkles,
      color: 'from-yellow-500 to-gold-300'
    },
    {
      id: '100-sky-shot',
      name: '100 Starburst Sky Shot',
      shotsCount: 100,
      description: 'A rhythmic performance of gold crown crackles, multi-colored chrysanthemums, and matrix flares.',
      features: [
        '1-Minute intense celebration',
        'Max altitude: 130 feet',
        'Multi-colored brilliant star breaks'
      ],
      priceRange: 'Classic Segment',
      icon: Zap,
      color: 'from-yellow-400 to-amber-300'
    },
    {
      id: '60-sky-shot',
      name: '60 Prestige Sky Shot',
      shotsCount: 60,
      description: 'Intimate, fast-paced celebratory performance of gold glitters and blue starry aerial breaks.',
      features: [
        '45-Second high-energy burst',
        'Max altitude: 110 feet',
        'Excellent value for private parties'
      ],
      priceRange: 'Standard Premium',
      icon: Star,
      color: 'from-amber-400 to-yellow-300'
    }
  ];

  return (
    <section id="products" className="relative py-24 bg-luxury-dark overflow-hidden border-t border-gold-500/10">
      {/* Premium ambient light backgrounds */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-gold-500/5 to-transparent rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-400 block mb-2">Our Premium Inventory</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
            High-Altitude <br />
            <span className="gold-text-gradient gold-text-glow">Sky Shot Fireworks</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-gray-400 mt-4 max-w-xl mx-auto">
            Sourced from top-tier, licensed premium manufacturers. Built with legal, low-debris, maximum altitude propellant powders.
          </p>
          <div className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mt-5" />
        </div>

        {/* Products Grid - Re-engineered to list mode without images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-16">
          {productsData.map((prod) => {
            const Icon = prod.icon;
            return (
              <div
                key={prod.id}
                className="group relative flex flex-col justify-between h-full rounded-xl bg-luxury-card/30 backdrop-blur-md border border-gold-500/10 hover:border-gold-500/30 overflow-hidden transition-all duration-500 hover:-translate-y-1.5 p-6"
              >
                {/* Glowing subtle hover effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-gold-500/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                {/* Large Subtle background shot-count watermark */}
                <div className="absolute right-2 top-2 text-[56px] font-black font-display text-gold-500/[0.03] select-none pointer-events-none group-hover:scale-110 transition-transform duration-500">
                  {prod.shotsCount}
                </div>

                <div>
                  {/* Category / Segment Header */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="px-2 py-0.5 rounded bg-luxury-black border border-gold-500/15 text-[8px] font-mono uppercase tracking-widest text-gold-400">
                      {prod.priceRange}
                    </span>
                    <span className="text-[10px] font-mono text-gray-500 font-bold">{prod.shotsCount} SHOTS</span>
                  </div>

                  {/* Icon Box */}
                  <div className={`w-11 h-11 rounded-lg bg-gold-950/30 border border-gold-500/10 flex items-center justify-center mb-5 group-hover:border-gold-500/30 transition-colors`}>
                    <Icon className="w-5 h-5 text-gold-400 group-hover:scale-110 transition-transform" />
                  </div>

                  {/* Title & One-line Description */}
                  <h3 className="font-display text-sm font-bold text-white mb-2 uppercase tracking-wide group-hover:text-gold-300 transition-colors">
                    {prod.name}
                  </h3>
                  <p className="font-sans text-[11px] text-gray-400 leading-relaxed mb-6">
                    {prod.description}
                  </p>

                  {/* Premium Bullet Highlights */}
                  <div className="space-y-2 pt-4 border-t border-gold-500/5">
                    {prod.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-gold-400" />
                        <span className="text-[10px] text-gray-400 font-sans">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Individual Mini Link */}
                <div className="mt-6 pt-4 border-t border-gold-500/5">
                  <a
                    href={`https://wa.me/${ownerPhone}?text=Hi%20Dhakad%20Patakha%20Mart,%20I'm%20interested%20in%20the%20${prod.shotsCount}%20Shots%20Sky%20Shot%20Fireworks.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    referrerPolicy="no-referrer"
                    className="text-[10px] uppercase tracking-widest text-gold-400/80 hover:text-gold-300 font-bold flex items-center gap-1 justify-center py-1 transition-colors"
                  >
                    Select Option
                    <ChevronRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Core Segment CTA Bar: Book Now & WhatsApp */}
        <div className="max-w-xl mx-auto rounded-xl bg-luxury-card/50 border border-gold-500/15 backdrop-blur-md p-6 sm:p-8 text-center shadow-2xl relative overflow-hidden group mb-16">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/[0.02] rounded-full filter blur-xl pointer-events-none" />
          
          <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider mb-2">
            Ready to Light Up Your Skies?
          </h3>
          <p className="font-sans text-xs text-gray-400 max-w-sm mx-auto mb-6">
            Get instant custom quotes for full synchronized show configurations. Our expert team takes care of all regulatory permits.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-sm mx-auto">
            <a
              href="#booking"
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-gradient-to-r from-gold-600 to-gold-400 text-luxury-black font-bold text-xs uppercase tracking-widest hover:opacity-95 shadow-lg shadow-gold-500/10 active:scale-98 transition-all"
            >
              <CalendarCheck className="w-4 h-4 text-luxury-black" />
              Book Show Now
            </a>

            <a
              href={`https://wa.me/${ownerPhone}?text=Hi%20Dhakad%20Patakha%20Mart,%20I%20want%20to%20discuss%20booking%20Sky%20Shot%20fireworks%20for%20my%20event.`}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-emerald-600/10 active:scale-98 transition-all"
            >
              <MessageSquare className="w-4 h-4 fill-white text-emerald-600" />
              WhatsApp Price List
            </a>
          </div>
        </div>

        {/* Warning/Safety Disclaimer */}
        <div className="p-5 rounded-xl border border-amber-500/15 bg-amber-950/5 flex items-start gap-4 max-w-3xl mx-auto">
          <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-amber-300 uppercase tracking-widest mb-1">Licensed Pyrotechnic Safety & Regulations</p>
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              All sky shots and high-altitude fireworks are strictly managed and detonated exclusively by our licensed, trained crew at designated safe clearance ranges. We guarantee 100% compliance with local Madhya Pradesh safety laws and fire hazard protocol standards.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
