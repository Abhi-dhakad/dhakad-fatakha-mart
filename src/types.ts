export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: 'entry' | 'effects' | 'media';
  imageUrl: string;
  highlights: string[];
}

export interface ProductItem {
  id: string;
  name: string;
  shotsCount: number;
  description: string;
  imageUrl: string;
  features: string[];
  priceRange?: string; // Optional price or estimate
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'wedding' | 'pyro' | 'stage' | 'celebration';
  imageUrl: string;
  description?: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  content: string;
  rating: number;
  date: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BookingFormData {
  name: string;
  mobile: string;
  eventType: string;
  eventDate: string;
  location: string;
  budget: string;
  message: string;
}
