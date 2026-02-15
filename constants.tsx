
import { MediaWork, ServiceCategory, SessionPackage } from './types';

export const PORTFOLIO_ITEMS: MediaWork[] = [
  {
    id: '1',
    title: 'Oblique Perspectives',
    category: ServiceCategory.PHOTOGRAPHY,
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&h=1000&auto=format&fit=crop',
    description: 'An exploration of modern skyscraper geometry using extreme low-angle perspectives and high-contrast shadow play.'
  },
  {
    id: '2',
    title: 'The Sharp Narrative',
    category: ServiceCategory.VIDEOGRAPHY,
    imageUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=800&h=1000&auto=format&fit=crop',
    description: 'A 4K short film focusing on the rhythmic intersection of human movement and industrial architecture.'
  },
  {
    id: '3',
    title: 'Linear Identity',
    category: ServiceCategory.BRANDING,
    imageUrl: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&h=1000&auto=format&fit=crop',
    description: 'Minimalist branding for a tech hardware startup, focusing on isometric icons and rigid grid systems.'
  },
  {
    id: '4',
    title: 'Concrete Voids',
    category: ServiceCategory.PHOTOGRAPHY,
    imageUrl: 'https://images.unsplash.com/photo-1511149755277-ed7735af602b?q=80&w=800&h=1000&auto=format&fit=crop',
    description: 'Capturing the negative space in brutalist architecture through a monochrome lens.'
  },
  {
    id: '5',
    title: 'Aperture Motion',
    category: ServiceCategory.VIDEOGRAPHY,
    imageUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&h=1000&auto=format&fit=crop',
    description: 'Experimental light-painting video work exploring the physics of light refraction in prism lenses.'
  },
  {
    id: '6',
    title: 'Structured Portraits',
    category: ServiceCategory.PHOTOGRAPHY,
    imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&h=1000&auto=format&fit=crop',
    description: 'Editorial portraiture using sharp-edged light modifiers to sculpt the subjects facial features with precision.'
  }
];

export const SERVICE_PACKAGES: SessionPackage[] = [
  {
    id: 'p1',
    name: 'Standard Perspective',
    category: ServiceCategory.PHOTOGRAPHY,
    price: '$350',
    duration: '2 Hours',
    features: ['Precision Retouching', 'Geometric Composition', '15 Final Shots', 'Social Ready Edits']
  },
  {
    id: 'p2',
    name: 'Cinematic Frame',
    category: ServiceCategory.VIDEOGRAPHY,
    price: '$950',
    duration: '5 Hours',
    features: ['4K Delivery', 'Original Score', 'Color Science', 'Sound Engineering']
  },
  {
    id: 'p3',
    name: '360° Creative Audit',
    category: ServiceCategory.BRANDING,
    price: '$1,800',
    duration: 'Full Project',
    features: ['Brand Positioning', 'Visual Language', 'Multi-Asset Campaign', 'Asset Management']
  }
];
