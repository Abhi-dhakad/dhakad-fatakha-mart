import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import Products from './components/Products';
import Gallery from './components/Gallery';
import InstagramFollow from './components/InstagramFollow';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import BookingForm from './components/BookingForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

export default function App() {
  // Global configured variables for seamless updates
  const ownerWhatsApp = "918889867372"; // Pre-formatted country code for WhatsApp redirects
  const ownerCall = "+918889867372";    // Call direct string

  return (
    <div className="bg-luxury-black text-gray-100 min-h-screen relative overflow-x-hidden selection:bg-gold-500 selection:text-luxury-black">
      {/* 1. Sticky Navigation Bar */}
      <Navbar ownerPhone={ownerWhatsApp} />

      {/* 2. Fullscreen Animated Hero */}
      <Hero ownerPhone={ownerWhatsApp} />

      {/* 3. About Company Narrative */}
      <About />

      {/* 4. Why Choose Us / Credentials Bento Grid */}
      <WhyChooseUs />

      {/* 5. Services Grid with Category filters */}
      <Services ownerPhone={ownerWhatsApp} />

      {/* 6. Products Section with Sky Shots and detailed specification matrices */}
      <Products ownerPhone={ownerWhatsApp} />

      {/* 7. Gallery Segment with Lightbox categories */}
      <Gallery />

      {/* 7.5 Standalone Instagram Social proofs */}
      <InstagramFollow />

      {/* 8. Testimonials slider card */}
      <Testimonials />

      {/* 9. FAQ Section */}
      <FAQ />

      {/* 10. Booking Request Form */}
      <BookingForm ownerPhone={ownerWhatsApp} />

      {/* 11. Contact Details with responsive Embedded map */}
      <Contact ownerPhone={ownerCall} />

      {/* 12. Corporate Footing with Indexes parameters descriptors */}
      <Footer ownerPhone={ownerWhatsApp} />

      {/* 13. Floating Mobile Fast Action Shortcuts */}
      <FloatingButtons ownerPhone={ownerWhatsApp} />
    </div>
  );
}
