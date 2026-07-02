import React from 'react';
import { Sparkles, Award, ShieldAlert, HeartHandshake, MapPin, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const credentials = [
    {
      icon: <ShieldAlert className="w-5 h-5 text-gold-400" />,
      title: "Compromise-Free Safety",
      desc: "All events utilize certified, non-toxic, and hazard-free eco-friendly Cold Pyro & Sparkular technology with double backup mechanisms."
    },
    {
      icon: <Award className="w-5 h-5 text-gold-400" />,
      title: "Royal Aesthetic Design",
      desc: "We don't just light crackers; we engineer synchronised visual symphonies customized to your wedding theme and music choices."
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-gold-400" />,
      title: "Trusted by Wedding Planners",
      desc: "Our high reliability and sharp timing are why major destination wedding organizers across Central India partner with us."
    }
  ];

  return (
    <section id="about" className="relative py-24 bg-luxury-black overflow-hidden border-t border-gold-500/10">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-900/10 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-900/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Visual Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-gold-800 via-gold-500 to-gold-900 opacity-20 blur-xl animate-pulse" />
            <div className="relative rounded-2xl bg-luxury-dark border-2 border-gold-500/20 shadow-2xl overflow-hidden glass-panel-heavy">
              
              {/* Premium Header Banner Image */}
              <div className="h-48 w-full overflow-hidden relative border-b border-gold-500/10">
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark via-transparent to-transparent z-10" />
                <img
                  src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800"
                  alt="Dhakad Premium Event Showcase"
                  className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-4 left-6 z-20 px-3 py-1 rounded bg-gold-500 text-luxury-black text-[9px] uppercase tracking-widest font-mono font-bold">
                  Crew In Action
                </span>
              </div>

              <div className="p-8 sm:p-10">
                <div className="absolute top-48 right-0 -mr-12 -mt-12 w-48 h-48 bg-gold-500/5 rounded-full filter blur-xl" />
                
                <div className="flex items-center gap-3 mb-6">
                  <span className="p-2 rounded bg-gold-500/10 text-gold-400">
                    <Sparkles className="w-6 h-6" />
                  </span>
                  <span className="font-display font-bold text-xs uppercase tracking-widest text-gold-300">ESTABLISHED QUALITY</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4 uppercase">
                  DHAKAD PATAKHA <br />
                  <span className="gold-text-gradient">MART & EVENTS</span>
                </h3>
                
                <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed mb-6">
                  Under the leadership of <strong className="text-gold-200">Aakash Dhakad</strong>, Dhakad Patakha Mart has evolved from a premium fireworks merchant to Central India's premier Special Effects & Wedding Entry engineering firm.
                </p>

                <div className="space-y-3 font-mono text-xs text-gold-400/80 mb-8 border-t border-b border-gold-500/10 py-5">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gold-500" />
                    <span>Headquarters: Shujalpur, Madhya Pradesh</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-500" />
                    <span>Licensed & Certified Pyrotechnicians</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-500" />
                    <span>100% Sparkular & Cold Burning Pyro Tech</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-gold-950/10 border border-gold-500/10 rounded-xl p-4">
                  <div className="text-3xl font-display font-extrabold text-gold-400">2+</div>
                  <div className="text-[10px] uppercase tracking-widest text-gray-400 font-sans leading-snug">
                    Years of Lighting Up Royal Weddings & Celebrations
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Descriptive Content */}
          <div className="lg:col-span-7">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-400 block mb-2">Our Royal Narrative</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight mb-6 leading-tight">
              Pioneering the Art of <br />
              <span className="gold-text-gradient gold-text-glow">Luxury Event Entries</span>
            </h2>

            <p className="font-sans text-sm sm:text-base text-gray-300 leading-relaxed mb-8">
              Every milestone celebration deserves a grand, unforgettable climax. We design visual spectacles that leave guests in absolute awe. From the silent, sparkling elegance of cold pyrotechnic fountains to high-tech Sparkular waterfall effects and customized grand sky displays, we coordinate every micro-second to deliver a truly royal experience.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
              {credentials.map((cred, idx) => (
                <div key={idx} className="flex gap-4 p-5 rounded-xl bg-luxury-card/50 border border-gold-500/5 hover:border-gold-500/10 transition-colors">
                  <div className="p-2 rounded bg-gold-950/30 border border-gold-500/20 h-fit">
                    {cred.icon}
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-semibold text-gold-200 uppercase tracking-widest mb-1.5">{cred.title}</h4>
                    <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed">{cred.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
