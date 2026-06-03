export type UserRole = 'business_owner' | 'investor' | 'corporate' | 'admin';
export type VerificationTier = 'basic' | 'verified' | 'financially_reviewed' | 'due_diligence_ready';
export type ListingType = 'investment' | 'acquisition' | 'partnership' | 'procurement';
export type ListingStatus = 'draft' | 'active' | 'under_negotiation' | 'completed' | 'withdrawn';
export type BusinessStatus = 'draft' | 'active' | 'paused' | 'sold' | 'closed';
export type PlanType = 'free' | 'growth' | 'premium';
export type ProgressType = 'milestone' | 'financial' | 'media' | 'award' | 'team' | 'product';
export type TransactionType = 'investment' | 'acquisition' | 'partnership' | 'procurement';
export type TransactionStatus = 'initiated' | 'due_diligence' | 'negotiating' | 'agreed' | 'completed' | 'cancelled';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  role: UserRole;
  avatar_url?: string;
  is_verified: boolean;
  verification_tier: VerificationTier;
  created_at: string;
}

export interface Business {
  id: string;
  owner_id: string;
  name: string;
  slug: string;
  description: string;
  sector: string;
  subsector?: string;
  location_province: string;
  location_city: string;
  address?: string;
  website?: string;
  year_established?: number;
  registration_number?: string;
  bee_level?: string;
  black_owned: boolean;
  women_owned: boolean;
  youth_owned: boolean;
  employee_count?: number;
  annual_revenue?: number;
  annual_ebitda?: number;
  growth_rate?: number;
  valuation_low?: number;
  valuation_mid?: number;
  valuation_high?: number;
  valuation_confidence?: 'low' | 'medium' | 'high';
  logo_url?: string;
  cover_image_url?: string;
  status: BusinessStatus;
  plan: PlanType;
  view_count: number;
  created_at: string;
  updated_at: string;
  owner?: Profile;
  media?: BusinessMedia[];
  updates?: ProgressUpdate[];
  listings?: Listing[];
}

export interface BusinessMedia {
  id: string;
  business_id: string;
  type: 'image' | 'video' | 'document';
  url: string;
  caption?: string;
  created_at: string;
}

export interface Listing {
  id: string;
  business_id: string;
  type: ListingType;
  title: string;
  description: string;
  ask_amount?: number;
  ask_equity?: number;
  minimum_investment?: number;
  status: ListingStatus;
  is_featured: boolean;
  is_private: boolean;
  created_at: string;
  updated_at: string;
  business?: Business;
}

export interface ProgressUpdate {
  id: string;
  business_id: string;
  type: ProgressType;
  title: string;
  content?: string;
  metrics?: Record<string, number>;
  image_url?: string;
  created_at: string;
}

export interface Enquiry {
  id: string;
  listing_id: string;
  sender_id: string;
  message: string;
  is_nda_signed: boolean;
  status: 'unread' | 'read' | 'replied' | 'archived';
  created_at: string;
  sender?: Profile;
}

export interface Transaction {
  id: string;
  listing_id?: string;
  business_id?: string;
  buyer_id?: string;
  seller_id: string;
  type: TransactionType;
  value?: number;
  platform_fee?: number;
  status: TransactionStatus;
  created_at: string;
  completed_at?: string;
}

export interface ValuationInput {
  annual_revenue: number;
  annual_ebitda: number;
  sector: string;
  employee_count: number;
  growth_rate: number;
  years_established: number;
  asset_value?: number;
}

export interface ValuationResult {
  low: number;
  mid: number;
  high: number;
  method: string;
  confidence: 'low' | 'medium' | 'high';
}
