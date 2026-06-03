export const PROVINCES = [
  'Gauteng',
  'Western Cape',
  'KwaZulu-Natal',
  'Eastern Cape',
  'Free State',
  'Mpumalanga',
  'North West',
  'Limpopo',
  'Northern Cape',
];

export const SECTORS = [
  { value: 'agriculture', label: 'Agriculture & Farming', multiple_revenue: 0.5, multiple_ebitda: 3.5 },
  { value: 'technology', label: 'Technology & Software', multiple_revenue: 4.0, multiple_ebitda: 12.0 },
  { value: 'retail', label: 'Retail & Consumer Goods', multiple_revenue: 0.6, multiple_ebitda: 4.0 },
  { value: 'manufacturing', label: 'Manufacturing', multiple_revenue: 0.8, multiple_ebitda: 5.5 },
  { value: 'healthcare', label: 'Healthcare & Wellness', multiple_revenue: 1.2, multiple_ebitda: 7.0 },
  { value: 'education', label: 'Education & Training', multiple_revenue: 1.0, multiple_ebitda: 6.0 },
  { value: 'financial_services', label: 'Financial Services', multiple_revenue: 2.5, multiple_ebitda: 10.0 },
  { value: 'construction', label: 'Construction & Engineering', multiple_revenue: 0.4, multiple_ebitda: 3.0 },
  { value: 'hospitality', label: 'Hospitality & Tourism', multiple_revenue: 0.7, multiple_ebitda: 4.5 },
  { value: 'transport', label: 'Transport & Logistics', multiple_revenue: 0.5, multiple_ebitda: 3.5 },
  { value: 'media', label: 'Media & Entertainment', multiple_revenue: 1.5, multiple_ebitda: 6.5 },
  { value: 'professional_services', label: 'Professional Services', multiple_revenue: 1.0, multiple_ebitda: 5.0 },
  { value: 'real_estate', label: 'Real Estate', multiple_revenue: 1.8, multiple_ebitda: 8.0 },
  { value: 'energy', label: 'Energy & Utilities', multiple_revenue: 1.5, multiple_ebitda: 7.0 },
  { value: 'food_beverage', label: 'Food & Beverage', multiple_revenue: 0.6, multiple_ebitda: 4.0 },
  { value: 'other', label: 'Other', multiple_revenue: 0.5, multiple_ebitda: 3.5 },
];

export const BEE_LEVELS = [
  { value: '1', label: 'Level 1 (100% BEE)' },
  { value: '2', label: 'Level 2 (125% BEE)' },
  { value: '3', label: 'Level 3 (110% BEE)' },
  { value: '4', label: 'Level 4 (100% BEE)' },
  { value: '5', label: 'Level 5 (80% BEE)' },
  { value: '6', label: 'Level 6 (60% BEE)' },
  { value: '7', label: 'Level 7 (50% BEE)' },
  { value: '8', label: 'Level 8 (10% BEE)' },
  { value: 'non_compliant', label: 'Non-Compliant (0% BEE)' },
];

export const LISTING_TYPES = [
  { value: 'investment', label: 'Seeking Investment', description: 'Raise capital by selling equity or debt' },
  { value: 'acquisition', label: 'Business for Sale', description: 'Sell your entire business or a majority stake' },
  { value: 'partnership', label: 'Strategic Partnership', description: 'Find partners for joint ventures or distribution' },
  { value: 'procurement', label: 'Supplier Listing', description: 'List as a supplier for corporate procurement' },
];

export const PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    description: 'Get started with basic visibility',
    features: [
      'Basic business profile',
      'Manual valuation worksheet',
      'Standard search visibility',
      '1 progress update/month',
      'Community support',
    ],
    cta: 'Get Started Free',
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 299,
    description: 'Everything you need to attract serious interest',
    features: [
      'Enhanced profile + media gallery',
      'Guided valuation engine',
      'Priority search ranking',
      'Unlimited progress updates',
      'Investor analytics dashboard',
      'Verified badge eligibility',
    ],
    cta: 'Start Growing',
    popular: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 999,
    description: 'Dedicated support and maximum exposure',
    features: [
      'Everything in Growth',
      'Featured listings on homepage',
      'Dedicated account manager',
      'Pitch deck generator',
      'Direct investor introductions',
      'BEE procurement matching',
      'Legal document templates',
    ],
    cta: 'Go Premium',
  },
];

export const SUCCESS_FEES = {
  investment: 0.02,
  acquisition: 0.015,
  partnership: 0.01,
  procurement: 0.01,
  max_fee: 500000,
};

export const VERIFICATION_COSTS = {
  verified: 150,
  financially_reviewed: 2500,
  due_diligence_ready: 10000,
};

export const APP_NAME = 'Mzansi Marketplace';
export const APP_TAGLINE = 'The Marketplace for African Small Businesses';
