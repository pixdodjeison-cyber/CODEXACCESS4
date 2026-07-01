export interface AccessibilityState {
  fontSizeFactor: number; // e.g. 1.0, 1.1, 1.2, 1.3, 0.8, 0.9
  contrast: 'normal' | 'high-contrast' | 'dark-contrast';
  grayscale: boolean;
  highlightLinks: boolean;
  textSpacing: boolean;
  dyslexiaFont: boolean;
  screenReaderActive: boolean;
}

export interface ServiceItem {
  id: string;
  category: 'dev' | 'mkt' | 'acc';
  title: string;
  description: string;
  details: string[];
  icon: string; // lucide icon name
  highlights: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  clientType: string;
  category: 'Site' | 'App' | 'E-commerce' | 'Sistema' | 'SEO' | 'Acessibilidade';
  imageUrl: string;
  description: string;
  technologies: string[];
  metrics: string;
  wcagApplied: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
  avatarUrl: string;
}

export interface LeadFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  urgency: 'baixa' | 'media' | 'alta';
}
