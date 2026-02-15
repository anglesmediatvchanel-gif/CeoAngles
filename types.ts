
export enum ServiceCategory {
  PHOTOGRAPHY = 'Photography',
  VIDEOGRAPHY = 'Videography',
  EDITING = 'Post-Production',
  BRANDING = 'Creative Direction'
}

export interface MediaWork {
  id: string;
  title: string;
  category: ServiceCategory;
  imageUrl: string;
  description: string;
}

export interface SessionPackage {
  id: string;
  name: string;
  category: ServiceCategory;
  price: string;
  duration: string;
  features: string[];
}

export interface BookingData {
  packageId: string;
  clientName: string;
  clientEmail: string;
  date: string;
  time: string;
  notes: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
