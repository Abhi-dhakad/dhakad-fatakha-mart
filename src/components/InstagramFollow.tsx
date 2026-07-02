import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Sparkles, Award, Users, Heart } from 'lucide-react';

export default function InstagramFollow() {
  const mockFeed = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600",
      likes: "1.2k",
      tag: "Royal Entry"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&q=80&w=600",
      likes: "982",
      tag: "Cold Pyro"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600",
      likes: "1.5k",
      tag: "Sparkular FX"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=600",
      likes: "874",
      tag: "Groom Swag"
    }
  ];

  return (
    <section id="instagram-follow" className="relative py-24 bg-luxury-dark overflow-hidden border-t border-gold-500/10">
      {/* Background accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-amber-500/5 via-pink-500/5 to-purple-600/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Luxury Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-400 block mb-2">Live Celebration Showcase</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
            Follow Our Journey <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-pink-500 to-purple-500 font-black">
              On Instagram
            </span>
          </h2>
          <div className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-pink-500 to-transparent mx-auto mt-5" />
          <p className="font-sans text-xs sm:text-sm text-gray-400 mt-4 max-w-lg mx-auto">
            Get daily wedding entry inspiration, behind-the-scenes event set-ups, and live pyrotechnics test demonstrations.
          </p>
        </div>

        {/* Premium Combined Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto">
          
          {/* Card Left: Action Panel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-luxury-card border border-gold-500/15 p-8 relative overflow-hidden group shadow-2xl glass-panel-heavy">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 rounded-full opacity-[0.06] filter blur-xl group-hover:scale-125 transition-transform duration-500" />
              
              <div className="flex items-center gap-3.5 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-pink-500/20">
                  <Instagram className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-black text-white tracking-wide">@dhakad_fataka_mart</h3>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-gold-400">Official Creator Handle</p>
                </div>
              </div>

              <p className="font-sans text-sm text-gray-300 leading-relaxed mb-8">
                Join our community of over <strong className="text-gold-200">5,000+ followers</strong> to stay updated with live recordings of Sparkular entries and grand sky shot fireworks displays across Madhya Pradesh.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-gold-950/40 border border-gold-500/20 flex items-center justify-center text-gold-400">
                    <Sparkles className="w-3 h-3" />
                  </div>
                  <span className="text-xs text-gray-400 font-sans">Daily Reels & Live Event Updates</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-gold-950/40 border border-gold-500/20 flex items-center justify-center text-gold-400">
                    <Award className="w-3 h-3" />
                  </div>
                  <span className="text-xs text-gray-400 font-sans">High Definition Visual Portfolio</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-gold-950/40 border border-gold-500/20 flex items-center justify-center text-gold-400">
                    <Users className="w-3 h-3" />
                  </div>
                  <span className="text-xs text-gray-400 font-sans">Active Event Crew Direct Interactions</span>
                </div>
              </div>

              <a
                href="https://instagram.com/dhakad_fataka_mart"
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="flex items-center justify-center gap-2.5 w-full py-4 rounded font-bold text-xs uppercase tracking-widest bg-gradient-to-r from-amber-500 via-pink-500 to-purple-600 hover:opacity-90 active:scale-98 shadow-xl shadow-pink-500/10 text-white transition-all duration-300"
              >
                <Instagram className="w-4 h-4" />
                Follow Us Now
              </a>
            </div>
          </div>

          {/* Card Right: Mock Portfolio Feed Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            {mockFeed.map((post) => (
              <a
                key={post.id}
                href="https://instagram.com/dhakad_fataka_mart"
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="group relative rounded-xl overflow-hidden aspect-square border border-gold-500/10 bg-luxury-black block"
              >
                <img
                  src={post.image}
                  alt={post.tag}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-luxury-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <div className="flex justify-between items-center text-white text-xs">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-gold-300">
                      #{post.tag.replace(' ', '')}
                    </span>
                    <span className="flex items-center gap-1 font-sans text-[10px]">
                      <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                      {post.likes}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
