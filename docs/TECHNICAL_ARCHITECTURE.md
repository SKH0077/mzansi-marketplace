# Mzansi Marketplace — Technical Architecture

## 1. Overview

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| UI Components | shadcn/ui + Radix UI primitives |
| Backend | Next.js API Routes + Server Actions |
| Database | PostgreSQL (Supabase) |
| Auth | Supabase Auth (Magic Link + OAuth) |
| Storage | Supabase Storage |
| Payments | Paystack (ZAR) |
| Search | PostgreSQL Full-Text Search (Phase 1) → Algolia (Phase 2) |
| Hosting | Vercel |

## 2. Database Schema

```sql
-- Users (managed by Supabase Auth, extended here)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  full_name text,
  phone text,
  role text not null check (role in ('business_owner', 'investor', 'corporate', 'admin')),
  avatar_url text,
  is_verified boolean default false,
  verification_tier text default 'basic' check (verification_tier in ('basic', 'verified', 'financially_reviewed', 'due_diligence_ready')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Businesses
create table public.businesses (
  id uuid default gen_random_uuid() primary key,
  owner_id uuid references public.profiles(id) on delete cascade not null,
  name text not null,
  slug text unique not null,
  description text,
  sector text not null,
  subsector text,
  location_province text not null,
  location_city text not null,
  address text,
  website text,
  year_established int,
  registration_number text,
  bee_level text check (bee_level in ('1', '2', '3', '4', '5', '6', '7', '8', 'non_compliant')),
  black_owned boolean default false,
  women_owned boolean default false,
  youth_owned boolean default false,
  employee_count int,
  annual_revenue decimal(15,2),
  annual_ebitda decimal(15,2),
  growth_rate decimal(5,2), -- percentage
  valuation_low decimal(15,2),
  valuation_mid decimal(15,2),
  valuation_high decimal(15,2),
  valuation_confidence text check (valuation_confidence in ('low', 'medium', 'high')),
  logo_url text,
  cover_image_url text,
  status text default 'draft' check (status in ('draft', 'active', 'paused', 'sold', 'closed')),
  plan text default 'free' check (plan in ('free', 'growth', 'premium')),
  plan_expires_at timestamptz,
  view_count int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Business Media Gallery
create table public.business_media (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  type text not null check (type in ('image', 'video', 'document')),
  url text not null,
  caption text,
  created_at timestamptz default now()
);

-- Listings
create table public.listings (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  type text not null check (type in ('investment', 'acquisition', 'partnership', 'procurement')),
  title text not null,
  description text,
  ask_amount decimal(15,2),
  ask_equity decimal(5,2), -- percentage for investment
  minimum_investment decimal(15,2),
  status text default 'active' check (status in ('draft', 'active', 'under_negotiation', 'completed', 'withdrawn')),
  is_featured boolean default false,
  is_private boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Progress Updates (Living Profile)
create table public.progress_updates (
  id uuid default gen_random_uuid() primary key,
  business_id uuid references public.businesses(id) on delete cascade not null,
  type text not null check (type in ('milestone', 'financial', 'media', 'award', 'team', 'product')),
  title text not null,
  content text,
  metrics jsonb, -- e.g., {"revenue": 1500000, "employees": 12}
  image_url text,
  created_at timestamptz default now()
);

-- Verification Documents
create table public.verification_documents (
  id uuid default gen_random_uuid() primary key,
  profile_id uuid references public.profiles(id) on delete cascade not null,
  type text not null check (type in ('id_document', 'business_registration', 'proof_of_address', 'financial_statements', 'tax_clearance', 'bee_certificate')),
  url text not null,
  status text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  notes text,
  created_at timestamptz default now()
);

-- Transactions / Deals
create table public.transactions (
  id uuid default gen_random_uuid() primary key,
  listing_id uuid references public.listings(id) on delete set null,
  business_id uuid references public.businesses(id) on delete set null,
  buyer_id uuid references public.profiles(id),
  seller_id uuid references public.profiles(id) not null,
  type text not null check (type in ('investment', 'acquisition', 'partnership', 'procurement')),
  value decimal(15,2),
  platform_fee decimal(15,2),
  status text default 'initiated' check (status in ('initiated', 'due_diligence', 'negotiating', 'agreed', 'completed', 'cancelled')),
  created_at timestamptz default now(),
  completed_at timestamptz
);

-- Reviews / Ratings
create table public.reviews (
  id uuid default gen_random_uuid() primary key,
  transaction_id uuid references public.transactions(id) on delete cascade,
  reviewer_id uuid references public.profiles(id) not null,
  reviewee_id uuid references public.profiles(id) not null,
  rating int not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz default now()
);

-- Saved / Watchlist
create table public.saved_listings (
  id uuid default gen_random_uuid() primary key,
  profile_id uuid references public.profiles(id) on delete cascade not null,
  listing_id uuid references public.listings(id) on delete cascade not null,
  created_at timestamptz default now(),
  unique(profile_id, listing_id)
);

-- Contact / Enquiries
create table public.enquiries (
  id uuid default gen_random_uuid() primary key,
  listing_id uuid references public.listings(id) on delete cascade not null,
  sender_id uuid references public.profiles(id) on delete cascade not null,
  message text not null,
  is_nda_signed boolean default false,
  status text default 'unread' check (status in ('unread', 'read', 'replied', 'archived')),
  created_at timestamptz default now()
);

-- Subscriptions / Payments
create table public.subscriptions (
  id uuid default gen_random_uuid() primary key,
  profile_id uuid references public.profiles(id) on delete cascade not null,
  business_id uuid references public.businesses(id) on delete cascade,
  plan text not null check (plan in ('growth', 'premium')),
  amount decimal(10,2) not null,
  currency text default 'ZAR',
  paystack_reference text,
  status text default 'active' check (status in ('active', 'cancelled', 'expired')),
  started_at timestamptz default now(),
  expires_at timestamptz not null,
  created_at timestamptz default now()
);

-- Enable RLS
alter table public.profiles enable row level security;
alter table public.businesses enable row level security;
alter table public.business_media enable row level security;
alter table public.listings enable row level security;
alter table public.progress_updates enable row level security;
alter table public.verification_documents enable row level security;
alter table public.transactions enable row level security;
alter table public.reviews enable row level security;
alter table public.saved_listings enable row level security;
alter table public.enquiries enable row level security;
alter table public.subscriptions enable row level security;

-- RLS Policies (simplified)
create policy "Public profiles are viewable by everyone"
  on public.profiles for select using (true);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

create policy "Businesses are viewable by everyone"
  on public.businesses for select using (true);

create policy "Owners can manage own business"
  on public.businesses for all using (auth.uid() = owner_id);

create policy "Listings are viewable by everyone"
  on public.listings for select using (true);

create policy "Owners can manage own listings"
  on public.listings for all using (auth.uid() in (
    select owner_id from public.businesses where id = listings.business_id
  ));
```

## 3. API Routes

```
/api/auth/*                    → Supabase Auth
/api/businesses                → CRUD businesses
/api/businesses/[id]/media     → Media uploads
/api/businesses/[id]/updates   → Progress updates
/api/listings                  → CRUD listings
/api/listings/search           → Search & filter
/api/valuations                → Valuation engine
/api/enquiries                 → Contact forms
/api/transactions              → Deal management
/api/subscriptions             → Paystack webhooks
/api/webhooks/paystack         → Payment confirmations
```

## 4. Page Structure

```
/                              → Landing page
/auth/login                    → Login
/auth/register                 → Register
/auth/callback                 → OAuth callback
/discover                      → Business discovery
/discover/[id]                 → Business detail
/listings                      → All listings
/listings/[id]                 → Listing detail
/dashboard                     → User dashboard
/dashboard/business            → My business
/dashboard/business/edit       → Edit business
/dashboard/listings            → My listings
/dashboard/listings/new        → Create listing
/dashboard/updates             → Progress updates
/dashboard/updates/new         → New update
/dashboard/enquiries           → Messages
/dashboard/valuation           → Valuation tool
/dashboard/verification        → KYC / verification
/dashboard/settings            → Account settings
/admin                         → Admin panel
/admin/businesses              → Business moderation
/admin/verifications           → Verification review
/admin/analytics               → Platform analytics
```

## 5. Component Architecture

```
app/
├── (marketing)/               → Public pages
│   ├── page.tsx               → Landing
│   ├── discover/
│   └── listings/
├── (dashboard)/               → Authenticated pages
│   ├── dashboard/
│   └── admin/
├── api/                       → API routes
├── layout.tsx                 → Root layout
└── globals.css

components/
├── ui/                        → shadcn/ui components
├── business/                  → Business profile components
├── listings/                  → Listing components
├── valuation/                 → Valuation engine UI
├── dashboard/                 → Dashboard layout & widgets
├── discover/                  → Search & filter components
└── marketing/                 → Landing page sections

lib/
├── supabase/                  → Supabase clients
├── paystack/                  → Payment integration
├── valuation/                 → Valuation algorithms
├── utils.ts                   → Utilities
└── constants.ts               → App constants

types/
├── database.ts                → Generated DB types
├── index.ts                   → App types
```
