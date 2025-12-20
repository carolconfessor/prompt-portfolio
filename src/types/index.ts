// Feature types
export interface Feature {
  id: string;
  title: string;
  description: string;
}

// Testimonial types
export interface Testimonial {
  id: string;
  author: string;
  role?: string;
  quote: string;
  avatarUrl?: string;
}

// Navigation types
export interface NavLink {
  id: string;
  label: string;
  href: string;
}

// Footer types
export interface FooterLinkGroup {
  id: string;
  title: string;
  links: NavLink[];
}

// Newsletter types
export interface NewsletterFormData {
  email: string;
}

// Blog types
export interface BlogPost {
  id: string;
  title: string;
  excerpt?: string;
  date: string;
  slug: string;
  author?: string;
  category?: string;
  readTime?: string;
}

// Button variants
export type ButtonVariant = 'primary' | 'secondary' | 'outline';
export type ButtonSize = 'small' | 'medium' | 'large';

// Component common props
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}
