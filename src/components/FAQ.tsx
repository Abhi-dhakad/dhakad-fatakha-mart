import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { FAQItem } from '../types';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "What is Cold Pyro, and is it 100% safe for indoor banquets?",
      answer: "Yes, absolutely! Cold Pyro (or Sparkular technology) utilizes a specialized titanium-zirconium composite alloy powder that burns at roughly 62°F (17°C). Unlike traditional gunpowder fireworks, the sparks emitted contain absolutely no heat, zero sulfur smell, and very minimal smoke. They are completely safe to touch, cannot burn clothing or carpet, and are approved for premium hotels, banquet halls, and indoor wedding stages."
    },
    {
      question: "Do you provide services outside of Shujalpur, MP?",
      answer: "Yes, we proudly serve all major towns and cities across Madhya Pradesh and Central India, including Bhopal, Indore, Ujjain, Dewas, Gwalior, Shajapur, Rajgarh, and Sehore. For locations far from our central hub, we adjust minor transportation logistics into the final custom budget quote."
    },
    {
      question: "How far in advance should we book your entry and firework services?",
      answer: "For premium wedding season dates (particularly November through February and April through June), we highly recommend booking 2 to 4 months in advance. Because we prioritize quality and send highly trained crew members to oversee safety at each venue, we limit the number of events we manage on a single day."
    },
    {
      question: "Are your special effects synchronized with our choice of music?",
      answer: "Yes! Our special effects and cold pyro sequencers are fired using computerized wireless RF consoles. Our onsite safety choreographer works closely with your Sangeet coordinator, DJ, or live orchestra team to ignite the Sparkular arches, heavy fog clouds, or aerial shells at the exact millisecond of your drop, cue, or wedding verse."
    },
    {
      question: "How much clearance and clearance height is needed for high-altitude Sky Shots?",
      answer: "Our premium sky shots (60, 100, 120, 240, and 288 boxes) reach altitude heights ranging from 90 to 180 feet. We require a clear outdoor space free of overhead utility lines, dry trees, or gas reserves, with a minimum guest safety radius of 20 to 30 meters. Our trained technicians conduct comprehensive onsite terrain pre-checks before setting up the firing launch matrix."
    },
    {
      question: "Do we require official local government permissions for fireworks shows?",
      answer: "For standard cold pyro, indoor Sparkular fountains, dry ice fog, and stage effects, NO permissions are required as they are completely non-hazard electronic devices. For large-scale professional high-altitude aerial firework displays, our firm handles standard licenses and legal permits with the municipal/district offices so that your big night is completely stress-free."
    }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-24 bg-luxury-black overflow-hidden border-t border-gold-500/10">
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-gold-900/5 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-400 block mb-2">Frequently Asked</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
            Inquiries & <br />
            <span className="gold-text-gradient gold-text-glow">Expert Answers</span>
          </h2>
          <div className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mt-5" />
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'border-gold-500/30 bg-luxury-card'
                    : 'border-gold-500/5 bg-luxury-card/30 hover:border-gold-500/15'
                }`}
              >
                {/* Question Accordion Button */}
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                >
                  <div className="flex items-start gap-3">
                    <HelpCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 transition-colors ${isOpen ? 'text-gold-400' : 'text-gray-500'}`} />
                    <span className="font-display text-sm sm:text-base font-bold text-white uppercase tracking-wide">
                      {faq.question}
                    </span>
                  </div>
                  <div className="flex-shrink-0 ml-4 p-1 rounded bg-luxury-dark/80 border border-gold-500/10 text-gold-400">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Answer Content Panel */}
                <div
                  className={`transition-all duration-500 ease-in-out ${
                    isOpen ? 'max-h-[300px] border-t border-gold-500/5 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <div className="p-6 font-sans text-xs sm:text-sm text-gray-400 leading-relaxed bg-luxury-black/35">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
