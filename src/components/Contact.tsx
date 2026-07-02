import React from 'react';
import { Phone, MessageSquare, MapPin, Clock, User, Compass, CalendarCheck, Instagram } from 'lucide-react';

interface ContactProps {
  ownerPhone: string;
}

export default function Contact({ ownerPhone }: ContactProps) {
  const businessHours = [
    { day: "Monday - Saturday", hours: "09:00 AM - 10:00 PM" },
    { day: "Sunday", hours: "10:00 AM - 08:00 PM" },
    { day: "Event Bookings", hours: "24 Hours Operational" }
  ];

  return (
    <section id="contact" className="relative py-24 bg-luxury-black overflow-hidden border-t border-gold-500/10">
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-gold-900/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-400 block mb-2">Connect With Us</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
            Our Headquarters <br />
            <span className="gold-text-gradient gold-text-glow">& Contact Center</span>
          </h2>
          <div className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mt-5" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Details Panel Column */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Owner/Primary contact card */}
            <div className="rounded-xl bg-luxury-card border border-gold-500/10 p-6 sm:p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full filter blur-xl" />
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-gold-950/40 border border-gold-500/20 flex items-center justify-center text-gold-400">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-gold-400">MANAGING DIRECTOR & OWNER</span>
                  <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider">Aakash Dhakad</h3>
                </div>
              </div>

              <div className="space-y-4">
                {/* Phone */}
                <a
                  href={`tel:${ownerPhone}`}
                  className="flex items-center gap-4 p-3 rounded-lg bg-luxury-black/40 border border-gold-500/5 hover:border-gold-500/20 transition-all group/item"
                >
                  <div className="p-2 rounded bg-gold-950/40 text-gold-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono text-gray-500 uppercase tracking-widest">Call Directly</span>
                    <span className="font-sans text-sm font-semibold text-white tracking-wide group-hover/item:text-gold-300 transition-colors">
                      +91 88898 67372
                    </span>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${ownerPhone}?text=Hi%20Aakash%20ji,%20I'm%20inquiring%20about%20event%20pyrotechnics.`}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex items-center gap-4 p-3 rounded-lg bg-luxury-black/40 border border-gold-500/5 hover:border-gold-500/20 transition-all group/item"
                >
                  <div className="p-2 rounded bg-emerald-950/40 text-emerald-400">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono text-gray-500 uppercase tracking-widest">WhatsApp Message</span>
                    <span className="font-sans text-sm font-semibold text-white tracking-wide group-hover/item:text-emerald-400 transition-colors">
                      +91 88898 67372
                    </span>
                  </div>
                </a>

                 {/* Instagram */}
                <a
                  href="https://instagram.com/dhakad_fataka_mart"
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="flex items-center gap-4 p-3 rounded-lg bg-luxury-black/40 border border-gold-500/5 hover:border-gold-500/20 hover:bg-gradient-to-r hover:from-amber-500/10 hover:via-pink-500/10 hover:to-purple-600/10 transition-all group/item"
                >
                  <div className="p-2 rounded bg-pink-950/40 text-pink-400 group-hover/item:bg-gradient-to-tr group-hover/item:from-amber-500 group-hover/item:via-pink-500 group-hover/item:to-purple-600 group-hover/item:text-white transition-all">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono text-gray-500 uppercase tracking-widest">Follow Official Instagram</span>
                    <span className="font-sans text-sm font-semibold text-white tracking-wide group-hover/item:text-pink-400 transition-colors">
                      @dhakad_fataka_mart
                    </span>
                  </div>
                </a>

                {/* Location Address */}
                <div className="flex items-start gap-4 p-3 rounded-lg bg-luxury-black/40 border border-gold-500/5">
                  <div className="p-2 rounded bg-gold-950/40 text-gold-400 flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono text-gray-500 uppercase tracking-widest">Head Office Address</span>
                    <address className="not-italic font-sans text-xs sm:text-sm text-gray-300 leading-relaxed mt-0.5">
                      Jamner, Shujalpur, <br />
                      District Shajapur, Madhya Pradesh, <br />
                      India — Pin 465113
                    </address>
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours Card */}
            <div className="rounded-xl bg-luxury-card border border-gold-500/10 p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6 border-b border-gold-500/10 pb-4">
                <Clock className="w-5 h-5 text-gold-400 animate-pulse" />
                <h4 className="font-display text-xs font-bold text-white uppercase tracking-widest">
                  Operating Hours
                </h4>
              </div>

              <div className="space-y-3">
                {businessHours.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs border-b border-gold-500/5 pb-2 last:border-b-0 last:pb-0">
                    <span className="font-sans text-gray-400 font-medium">{item.day}</span>
                    <span className="font-mono text-gold-300 font-semibold">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Interactive Google Map Column */}
          <div className="lg:col-span-7 h-full flex flex-col justify-between">
            <div className="relative rounded-2xl overflow-hidden border-2 border-gold-500/20 shadow-2xl h-[380px] lg:h-full min-h-[350px]">
              
              {/* Google Map Iframe pointing to Shujalpur MP Jamner */}
              <iframe
                title="Dhakad Patakha Mart Headquarters Shujalpur"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14670.364213968364!2d76.71391745484898!3d23.239744654519213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39634df6b6534ab3%3A0x6b13dfb3a9856f6c!2sShujalpur%2C%20Madhya%20Pradesh%20465113!5e0!3m2!1sen!2sin!4v1719871144000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full grayscale opacity-80 hover:grayscale-0 transition-all duration-500"
              />

              {/* Float badge top left for authenticity */}
              <div className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-lg bg-luxury-black/90 border border-gold-500/20 shadow-lg text-[10px] font-mono text-gold-400 uppercase tracking-widest flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-gold-400" />
                <span>GPS Navigation Ready</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
