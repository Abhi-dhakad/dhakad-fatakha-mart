import React, { useState } from 'react';
import { CalendarRange, Sparkles, Send, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';
import { BookingFormData } from '../types';

interface BookingFormProps {
  ownerPhone: string;
}

export default function BookingForm({ ownerPhone }: BookingFormProps) {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    mobile: '',
    eventType: '',
    eventDate: '',
    location: '',
    budget: '',
    message: ''
  });

  const [formErrors, setFormErrors] = useState<Partial<BookingFormData>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const eventTypes = [
    { value: 'Grand Wedding Entry', label: 'Grand Wedding Entry' },
    { value: 'Bridal Royal Entry', label: 'Bridal Royal Entry' },
    { value: 'Groom Premium Entry', label: 'Groom Premium Entry' },
    { value: 'Welcome Entry Arch', label: 'Royal Welcome Entry Arch' },
    { value: 'Birthday Star Entry', label: 'Birthday Star Entry' },
    { value: 'Haldi/Mehendi Entry', label: 'Haldi / Mehendi Special Entry' },
    { value: 'Sparkular & Cold Pyro Only', label: 'Sparkular & Cold Pyro Machine Setup' },
    { value: 'Professional Fireworks Show', label: 'Professional Aerial Fireworks Show' },
    { value: 'Stage CO2 Jets & Heavy Fog', label: 'Stage Heavy Fog & CO2 Blast' },
    { value: 'LED Stage Wall Display', label: 'Ultra-HD LED Stage Wall' }
  ];

  const budgetOptions = [
    { value: 'Standard (Under ₹15,000)', label: 'Standard Package (Under ₹15,000)' },
    { value: 'Premium (₹15,000 - ₹35,000)', label: 'Premium Package (₹15,000 - ₹35,000)' },
    { value: 'Luxury Grand (₹35,000 - ₹75,000)', label: 'Luxury Grand Package (₹35,000 - ₹75,000)' },
    { value: 'Royal Elite Display (₹75,000+)', label: 'Royal Elite / Custom Show (₹75,000+)' }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // clear error
    if (formErrors[name as keyof BookingFormData]) {
      setFormErrors({ ...formErrors, [name]: '' });
    }
  };

  const validateForm = (): boolean => {
    const errors: Partial<BookingFormData> = {};
    if (!formData.name.trim()) errors.name = 'Please enter your full name';
    
    // validate Indian phone number format
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.mobile.trim()) {
      errors.mobile = 'Please enter your mobile number';
    } else if (!phoneRegex.test(formData.mobile.replace(/\s+/g, ''))) {
      errors.mobile = 'Please enter a valid 10-digit Indian mobile number';
    }

    if (!formData.eventType) errors.eventType = 'Please select your celebration type';
    if (!formData.eventDate) errors.eventDate = 'Please select the date of your celebration';
    if (!formData.location.trim()) errors.location = 'Please specify the event location city/hall';
    if (!formData.budget) errors.budget = 'Please select your target budget segment';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    // Prepare WhatsApp URL and message payload
    const formattedMessage = `🎉 New Event Booking Request

👤 Name: ${formData.name}

📞 Mobile: ${formData.mobile}

🎊 Event Type: ${formData.eventType}

📅 Event Date: ${formData.eventDate}

📍 Location: ${formData.location}

💰 Budget: ${formData.budget}

📝 Message:
${formData.message || 'None provided'}

Please contact me regarding this booking.

Thank You.`;

    const encodedMessage = encodeURIComponent(formattedMessage);
    const whatsappUrl = `https://wa.me/918889867372?text=${encodedMessage}`;

    // Small timeout to give visual feedback before redirecting
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);

      // Open WhatsApp in a new tab/window
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      // Save to client local storage database
      const existingBookings = JSON.parse(localStorage.getItem('dhakad_bookings') || '[]');
      existingBookings.push({
        ...formData,
        id: 'b_' + Date.now(),
        submittedAt: new Date().toISOString()
      });
      localStorage.setItem('dhakad_bookings', JSON.stringify(existingBookings));
    }, 800);
  };

  const getWhatsAppUrl = () => {
    const formattedMessage = `🎉 New Event Booking Request

👤 Name: ${formData.name}

📞 Mobile: ${formData.mobile}

🎊 Event Type: ${formData.eventType}

📅 Event Date: ${formData.eventDate}

📍 Location: ${formData.location}

💰 Budget: ${formData.budget}

📝 Message:
${formData.message || 'None provided'}

Please contact me regarding this booking.

Thank You.`;

    return `https://wa.me/918889867372?text=${encodeURIComponent(formattedMessage)}`;
  };

  const handleReset = () => {
    setFormData({
      name: '',
      mobile: '',
      eventType: '',
      eventDate: '',
      location: '',
      budget: '',
      message: ''
    });
    setIsSubmitted(false);
  };

  return (
    <section id="booking" className="relative py-24 bg-luxury-dark overflow-hidden border-t border-gold-500/10">
      {/* Visual background accents */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold-900/5 rounded-full filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-900/10 rounded-full filter blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Informational Callout Column */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-gold-400 block mb-2">Reserve Your Date</span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight leading-tight">
                Secure Your <br />
                <span className="gold-text-gradient gold-text-glow">Royal Showcase</span>
              </h2>
              <div className="w-16 h-[1.5px] bg-gold-400 mt-4 mb-6" />
              
              <p className="font-sans text-sm sm:text-base text-gray-400 leading-relaxed mb-8">
                Ready to take your celebration to the ultimate level of grandeur? Fill out our luxury booking form. Our crew will review your date, local MP municipal constraints, and design a customized visual performance proposal that perfectly aligns with your schedule and themes.
              </p>

              <div className="space-y-4">
                <div className="flex gap-4 p-4 rounded-xl bg-luxury-card border border-gold-500/5">
                  <div className="p-2 h-fit rounded bg-gold-500/10 text-gold-400">
                    <CalendarRange className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="font-display text-xs font-bold text-white uppercase tracking-wider mb-1">Check Availability</h4>
                    <p className="font-sans text-xs text-gray-500">We receive high booking densities during lagan/wedding season dates. Early inquiries hold calendar priority.</p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-xl bg-luxury-card border border-gold-500/5">
                  <div className="p-2 h-fit rounded bg-gold-500/10 text-gold-400">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-xs font-bold text-white uppercase tracking-wider mb-1">Tailored Choreography</h4>
                    <p className="font-sans text-xs text-gray-500">Every booking includes custom site maps, safety triggers, and timing synchronization with sangeet tunes.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gold-500/10 text-center lg:text-left">
              <p className="font-mono text-[10px] uppercase tracking-widest text-gold-500/50">
                *Immediate emergency events? Call directly via navbar
              </p>
            </div>
          </div>

          {/* Form Container Column */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl bg-luxury-card border border-gold-500/15 p-6 sm:p-10 shadow-2xl glass-panel-heavy h-full flex flex-col justify-center">
              
              {!isSubmitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="flex items-center gap-2 mb-4 border-b border-gold-500/10 pb-4">
                    <span className="p-1 rounded bg-gold-500 text-luxury-black">
                      <Sparkles className="w-4 h-4" />
                    </span>
                    <h3 className="font-display text-base font-bold text-white uppercase tracking-widest">
                      Event Specification Matrix
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block text-[10px] uppercase tracking-widest text-gold-400/80 font-mono mb-1.5 font-semibold">Your Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Aakash Sharma"
                        className={`w-full px-4 py-3 rounded bg-luxury-black/60 border ${formErrors.name ? 'border-rose-500' : 'border-gold-500/15 focus:border-gold-400'} text-white text-sm focus:outline-none transition-colors font-sans`}
                      />
                      {formErrors.name && (
                        <p className="text-rose-400 text-[10px] uppercase tracking-wider mt-1 font-mono flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {formErrors.name}
                        </p>
                      )}
                    </div>

                    {/* Mobile */}
                    <div>
                      <label htmlFor="mobile" className="block text-[10px] uppercase tracking-widest text-gold-400/80 font-mono mb-1.5 font-semibold">Indian Mobile Number *</label>
                      <input
                        type="tel"
                        id="mobile"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleInputChange}
                        placeholder="e.g. 88898 67372"
                        className={`w-full px-4 py-3 rounded bg-luxury-black/60 border ${formErrors.mobile ? 'border-rose-500' : 'border-gold-500/15 focus:border-gold-400'} text-white text-sm focus:outline-none transition-colors font-sans`}
                      />
                      {formErrors.mobile && (
                        <p className="text-rose-400 text-[10px] uppercase tracking-wider mt-1 font-mono flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {formErrors.mobile}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Event Type */}
                    <div>
                      <label htmlFor="eventType" className="block text-[10px] uppercase tracking-widest text-gold-400/80 font-mono mb-1.5 font-semibold">Celebration Type *</label>
                      <select
                        id="eventType"
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded bg-luxury-black/60 border ${formErrors.eventType ? 'border-rose-500' : 'border-gold-500/15 focus:border-gold-400'} text-white text-sm focus:outline-none transition-colors font-sans`}
                      >
                        <option value="" className="bg-luxury-card text-gray-500">Select an effect setup</option>
                        {eventTypes.map((opt) => (
                          <option key={opt.value} value={opt.value} className="bg-luxury-card text-gray-300">
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {formErrors.eventType && (
                        <p className="text-rose-400 text-[10px] uppercase tracking-wider mt-1 font-mono flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {formErrors.eventType}
                        </p>
                      )}
                    </div>

                    {/* Event Date */}
                    <div>
                      <label htmlFor="eventDate" className="block text-[10px] uppercase tracking-widest text-gold-400/80 font-mono mb-1.5 font-semibold">Celebration Date *</label>
                      <input
                        type="date"
                        id="eventDate"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded bg-luxury-black/60 border ${formErrors.eventDate ? 'border-rose-500' : 'border-gold-500/15 focus:border-gold-400'} text-white text-sm focus:outline-none transition-colors font-sans`}
                      />
                      {formErrors.eventDate && (
                        <p className="text-rose-400 text-[10px] uppercase tracking-wider mt-1 font-mono flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {formErrors.eventDate}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Location */}
                    <div>
                      <label htmlFor="location" className="block text-[10px] uppercase tracking-widest text-gold-400/80 font-mono mb-1.5 font-semibold">Venue Location/Hall *</label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        placeholder="e.g. Shujalpur Hall / Indore Garden"
                        className={`w-full px-4 py-3 rounded bg-luxury-black/60 border ${formErrors.location ? 'border-rose-500' : 'border-gold-500/15 focus:border-gold-400'} text-white text-sm focus:outline-none transition-colors font-sans`}
                      />
                      {formErrors.location && (
                        <p className="text-rose-400 text-[10px] uppercase tracking-wider mt-1 font-mono flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {formErrors.location}
                        </p>
                      )}
                    </div>

                    {/* Budget Range */}
                    <div>
                      <label htmlFor="budget" className="block text-[10px] uppercase tracking-widest text-gold-400/80 font-mono mb-1.5 font-semibold">Target Budget Segment *</label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded bg-luxury-black/60 border ${formErrors.budget ? 'border-rose-500' : 'border-gold-500/15 focus:border-gold-400'} text-white text-sm focus:outline-none transition-colors font-sans`}
                      >
                        <option value="" className="bg-luxury-card text-gray-500">Select budget segment</option>
                        {budgetOptions.map((opt) => (
                          <option key={opt.value} value={opt.value} className="bg-luxury-card text-gray-300">
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      {formErrors.budget && (
                        <p className="text-rose-400 text-[10px] uppercase tracking-wider mt-1 font-mono flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {formErrors.budget}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message/Notes */}
                  <div>
                    <label htmlFor="message" className="block text-[10px] uppercase tracking-widest text-gold-400/80 font-mono mb-1.5 font-semibold">Custom Setup Notes & Ideas</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={3}
                      placeholder="e.g. Specify entry track song name, number of pyro points, special timing requests..."
                      className="w-full px-4 py-3 rounded bg-luxury-black/60 border border-gold-500/15 focus:border-gold-400 text-white text-sm focus:outline-none transition-colors font-sans resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="gold-btn w-full py-4 rounded text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-luxury-black border-t-transparent rounded-full animate-spin" />
                        PREPARING SECURE WHATSAPP DISPATCH...
                      </span>
                    ) : (
                      <>
                        <MessageSquare className="w-4 h-4 text-luxury-black fill-current" />
                        Book Now via WhatsApp
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Success Showcase Screen */
                <div className="text-center py-6">
                  <div className="w-20 h-20 bg-gold-950/40 border-2 border-gold-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-gold-400 animate-bounce" />
                  </div>

                  <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wider mb-2">
                    Booking Prepared!
                  </h3>
                  
                  <p className="text-[10px] font-mono text-gold-400/60 uppercase tracking-widest mb-6">
                    Instant WhatsApp Redirect Triggered
                  </p>

                  <p className="font-sans text-sm text-gray-300 max-w-md mx-auto leading-relaxed mb-10">
                    Thank you! Your booking details have been prepared. Please press Send in WhatsApp to complete your booking.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="flex items-center justify-center gap-2 px-6 py-4 rounded bg-emerald-600/90 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest shadow-xl shadow-emerald-600/10 transition-colors w-full"
                    >
                      <MessageSquare className="w-4 h-4 fill-white text-emerald-600" />
                      Open WhatsApp Again
                    </a>

                    <button
                      onClick={handleReset}
                      className="flex items-center justify-center px-6 py-4 rounded border border-gold-500/20 text-gold-400 text-xs font-semibold uppercase tracking-widest hover:bg-gold-500/10 transition-colors w-full"
                    >
                      Submit New Booking
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
