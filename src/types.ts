/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Property {
  id: string;
  name: string;
  location: string;
  price: number; // in Rupees or Euros (we will use Rupees or Euros nicely with formatting)
  currency: string;
  type: 'Residential' | 'Commercial' | 'Apartment' | 'Villa' | 'Plot' | 'Investment';
  bedrooms?: number;
  bathrooms?: number;
  areaSize: string;
  image: string;
  isFeatured: boolean;
  tag: string;
  features: string[];
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  propertyPurchased: string;
  rating: number;
  review: string;
  image: string;
}

export interface GoogleReview {
  id: string;
  name: string;
  verified: boolean;
  rating: number;
  review: string;
  date: string;
  profileImage: string;
}

export interface SuccessStory {
  id: string;
  title: string;
  category: string;
  description: string;
  metric: string;
  metricLabel: string;
  image: string;
  clientName: string;
  quote: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface SearchFilters {
  propertyType: string;
  budgetRange: string;
  city: string;
  area: string;
  bedrooms: string;
  bathrooms: string;
}

export interface ContactLead {
  name: string;
  email: string;
  phone: string;
  propertyType: string;
  budget: string;
  message: string;
  propertyName?: string;
  timestamp: string;
}
