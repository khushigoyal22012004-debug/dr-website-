export type NavTab = 'home' | 'about' | 'services' | 'technology' | 'testimonials' | 'contact' | 'book';

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  description: string;
  icon: string;
  benefits?: string[];
  duration?: string;
  suitableFor?: string;
  features?: string[];
  popular?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  initials: string;
  role?: string;
  review: string;
  rating: number;
  treatment?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BookingFormData {
  service: string;
  date: string;
  time: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message?: string;
}
