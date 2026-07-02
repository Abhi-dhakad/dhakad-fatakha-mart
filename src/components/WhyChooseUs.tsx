import React from 'react';
import { ShieldCheck, Zap, Sparkles, Clock, Compass, DollarSign } from 'lucide-react';

export default function WhyChooseUs() {
  const points = [
    {
      icon: <ShieldCheck className="w-6 h-6 text-gold-400" />,
      title: "100% Secure & Compliant",
      desc: "Your safety is our absolute priority. We use certified cold-burn technology with strictly controlled height ranges and fire-resistant floor matrices."
    },
    {
      icon: <Zap className="w-6 h-6 text-gold-400" />,
      title: "State-of-the-Art Controls",
      desc: "Our pyrotechnic sequences are fired using programmable computerized wireless consoles, ensuring microsecond precision synchronized with your entry tracks."
    },
    {
      icon: <Clock className="w-6 h-6 text-gold-400" />,
      title: "Punctual Execution",
      desc: "Weddings have tight schedules. Our crews set up early, conduct comprehensive silent safety pre-tests, and execute flawlessly on cue."
    },
    {
      icon: <Compass className="w-6 h-6 text-gold-400" />,
      title: "Customized choreography",
      desc: "No two events are the same. We map out specific fountain directions, firework burst heights, and smoke densities to fit your venue size perfectly."
    },
    {
      icon: <DollarSign className="w-6 h-6 text-gold-400" />,
      title: "Flexible Premium Budgets",
      desc: "We believe in transparent pricing. From simple premium pyro setups to absolute high-end royal multi-tiered visual entries, we design around your scope."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-gold-400" />,
      title: "Eco-Conscious Pyrotechnics",
      desc: "We utilize low-smoke, low-residue, smell-free cold fire devices which are completely safe for indoor banquets, hotels, and stage setups."
    }
  ];

  return (
    <section id="why-dhakad" className="relative py-24 bg-luxury-dark overflow-hidden border-t border-gold-500/10">
      {/* Background aesthetic details */}
      <div className="absolute inset-0 bg-radial-gradient(ellipse_at_bottom,rgba(197,160,71,0.02)_0%,transparent_70%) pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-400 block mb-2">Unmatched Craftsmanship</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
            Why Discerning Clients <br />
            <span className="gold-text-gradient gold-text-glow">Choose Dhakad Events</span>
          </h2>
          <div className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mt-5" />
        </div>

        {/* Bento/Grid style for why choose us */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((pt, idx) => (
            <div
              key={idx}
              className="relative p-6 sm:p-8 rounded-xl bg-luxury-card border border-gold-500/10 hover:border-gold-500/30 transition-all duration-300 group overflow-hidden"
            >
              {/* Decorative shimmer card background */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Highlight bar top */}
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-gold-400 transition-all duration-300 group-hover:w-full" />
              
              {/* Icon Container with glowing ring */}
              <div className="relative w-12 h-12 rounded-lg bg-gold-950/40 border border-gold-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <div className="absolute inset-0 rounded-lg bg-gold-500/10 animate-ping opacity-0 group-hover:opacity-100" />
                {pt.icon}
              </div>

              {/* Title & Description */}
              <h3 className="font-display text-base font-bold text-white uppercase tracking-wider mb-3 group-hover:text-gold-300 transition-colors duration-300">
                {pt.title}
              </h3>
              
              <p className="font-sans text-xs sm:text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                {pt.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Banner Trust Call-out */}
        <div className="mt-16 p-6 sm:p-10 rounded-2xl glass-panel-heavy border-gold-500/20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h4 className="font-display text-lg sm:text-xl font-bold text-white uppercase mb-2">
              Ready to Plan Your Grand Entry?
            </h4>
            <p className="font-sans text-xs sm:text-sm text-gray-400">
              Speak directly with our Special Effects Choreographer Aakash Dhakad for a custom quote.
            </p>
          </div>
          <div className="flex gap-4">
            <a
              href="tel:+918889867372"
              className="px-5 py-3 rounded text-xs uppercase tracking-widest font-semibold border border-gold-500/40 text-gold-400 hover:bg-gold-500/10 transition-colors duration-300"
            >
              Call Specialist
            </a>
            <a
              href="#booking"
              className="gold-btn px-6 py-3 rounded text-xs uppercase tracking-widest font-semibold"
            >
              Book Now
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
