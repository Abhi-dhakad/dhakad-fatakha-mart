import React, { useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TestimonialItem } from '../types';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials: TestimonialItem[] = [
    {
      id: 't1',
      name: 'Dr. Vivek Sharma',
      role: 'Bride Father',
      location: 'Bhopal, MP',
      content: 'Absolutely spellbinding! We booked Dhakad Patakha Mart for my daughter’s wedding entry and stage effects. The synchronized cold pyro fountains were perfectly timed with her entry song. Every single guest was talking about how royal it looked!',
      rating: 5,
      date: 'May 2026'
    },
    {
      id: 't2',
      name: 'Rohan & Srishti',
      role: 'Newlyweds',
      location: 'Indore, MP',
      content: 'The "Dancing in the Clouds" dry ice fog effect was spectacular. It felt like we were literally floating in heaven during our first dance on stage. Aakash and his crew are highly professional, polite, and came fully prepared.',
      rating: 5,
      date: 'June 2026'
    },
    {
      id: 't3',
      name: 'Amit Dhakad',
      role: 'Event Director',
      location: 'Shujalpur, MP',
      content: 'As an event planner, coordination is key. Dhakad Patakha Mart is my go-to team for all high-end pyro, sparklers, and LED wall setups. Their wireless computer console firing setup ensures there are zero delays. High-end safety protocols.',
      rating: 5,
      date: 'April 2026'
    },
    {
      id: 't4',
      name: 'Karan Malhotra',
      role: 'Groom',
      location: 'Ujjain, MP',
      content: 'The 288 Sky Shot show we booked for our reception grand finale was mesmerizing! It was like a professional stadium-level display right over our venue. Unbelievable height, vibrant gold tails, and completely managed safely by Aakash’s team.',
      rating: 5,
      date: 'February 2026'
    }
  ];

  const handleNext = () => {
    setCurrentIndex((currentIndex + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((currentIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="relative py-24 bg-luxury-dark overflow-hidden border-t border-gold-500/10">
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-gold-900/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-gold-400 block mb-2">Client Appreciations</span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight">
            Loved By Royal <br />
            <span className="gold-text-gradient gold-text-glow">Families & Couples</span>
          </h2>
          <div className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-gold-400 to-transparent mx-auto mt-5" />
        </div>

        {/* Testimonial slider / showcase */}
        <div className="relative rounded-2xl bg-luxury-card border border-gold-500/15 p-8 sm:p-12 md:p-16 shadow-2xl glass-panel-heavy">
          
          {/* Huge quotation background ornament */}
          <div className="absolute top-6 right-8 text-gold-500/5 pointer-events-none">
            <Quote className="w-40 h-40" />
          </div>

          <div className="relative z-10">
            {/* Rating Stars */}
            <div className="flex gap-1 mb-6 justify-center sm:justify-start">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-gold-400 text-gold-400 animate-pulse" />
              ))}
            </div>

            {/* Content text */}
            <blockquote className="font-sans text-lg sm:text-xl md:text-2xl text-gray-200 italic leading-relaxed mb-8 text-center sm:text-left">
              "{testimonials[currentIndex].content}"
            </blockquote>

            {/* Author details */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-gold-500/10 pt-6">
              <div className="text-center sm:text-left">
                <cite className="not-italic font-display text-base font-bold text-white tracking-wide block uppercase">
                  {testimonials[currentIndex].name}
                </cite>
                <span className="text-xs font-sans text-gold-400 font-medium tracking-wide">
                  {testimonials[currentIndex].role} — {testimonials[currentIndex].location}
                </span>
              </div>
              
              <div className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-gray-500">
                Celebrated: {testimonials[currentIndex].date}
              </div>
            </div>
          </div>

          {/* Navigation Arrows for Slider */}
          <div className="flex gap-3 justify-center sm:justify-end mt-8 border-t border-gold-500/5 pt-6">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full border border-gold-500/20 text-gold-400 hover:text-white hover:border-gold-300 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-full border border-gold-500/20 text-gold-400 hover:text-white hover:border-gold-300 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Small Trust badges below testimonials */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <span className="font-display font-bold text-xs sm:text-sm tracking-widest text-gold-300">★ BHOPAL DESTINATIONS</span>
          <span className="font-display font-bold text-xs sm:text-sm tracking-widest text-gold-300">★ INDORE WEDDINGS</span>
          <span className="font-display font-bold text-xs sm:text-sm tracking-widest text-gold-300">★ SHUJALPUR CELEBRATIONS</span>
          <span className="font-display font-bold text-xs sm:text-sm tracking-widest text-gold-300">★ CENTRAL INDIA PYRO</span>
        </div>

      </div>
    </section>
  );
}
