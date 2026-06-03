import Link from 'next/link';
import { Navbar } from '@/components/marketing/navbar';
import { BusinessCard } from '@/components/business/business-card';
import { ListingCard } from '@/components/listings/listing-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PLANS, APP_TAGLINE } from '@/lib/constants';
import { mockBusinesses, mockListings, getFeaturedListings } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';

export default function HomePage() {
  const featuredListings = getFeaturedListings();
  const featuredBusinesses = mockBusinesses.slice(0, 3);
  const stats = [
    { label: 'Registered Businesses', value: '5,700+' },
    { label: 'Active Listings', value: '1,200+' },
    { label: 'Total GMV', value: 'R 420M+' },
    { label: 'Successful Deals', value: '340+' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 sm:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center rounded-full border border-slate-700 bg-slate-800/50 px-3 py-1 text-sm font-medium text-slate-300 mb-6">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 mr-2"></span>
              Now open for business registrations
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
              List Your Business.<br />
              <span className="text-slate-400">Name Your Price.</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl">
              {APP_TAGLINE}. The first platform where South African SMEs can share their progress, 
              self-value their business, and list for investment, acquisition, or procurement — 
              all on their own terms.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/auth/register">
                <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                  List Your Business Free
                </Button>
              </Link>
              <Link href="/discover">
                <Button size="lg" variant="outline" className="border-slate-600 text-white hover:bg-slate-800">
                  Discover Businesses
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Featured Listings</h2>
              <p className="mt-2 text-slate-600">Hand-picked opportunities for investors and buyers</p>
            </div>
            <Link href="/listings" className="hidden sm:block">
              <Button variant="outline">View All Listings</Button>
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link href="/listings">
              <Button variant="outline">View All Listings</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Businesses */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Trending Businesses</h2>
              <p className="mt-2 text-slate-600">Growing SMEs making moves across South Africa</p>
            </div>
            <Link href="/discover" className="hidden sm:block">
              <Button variant="outline">Explore All</Button>
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredBusinesses.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">How It Works</h2>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
              From valuation to listing to closing — we have built the simplest way for SMEs 
              to access capital markets and corporate procurement.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Create Your Profile',
                description: 'Share your business story, upload financials, and build a living profile that grows with you.',
              },
              {
                step: '02',
                title: 'Know Your Worth',
                description: 'Use our guided valuation engine to understand what your business is worth before you list.',
              },
              {
                step: '03',
                title: 'List & Connect',
                description: 'Set your price, choose your deal type, and get discovered by investors, buyers, and corporates.',
              },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="text-6xl font-bold text-slate-100 absolute -top-4 left-0">{item.step}</div>
                <div className="relative pt-8">
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Simple, Transparent Pricing</h2>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
              List for free. Upgrade when you are ready. Pay success fees only when a deal closes.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            {PLANS.map((plan) => (
              <Card key={plan.id} className={plan.popular ? 'border-slate-900 ring-1 ring-slate-900' : ''}>
                <CardContent className="p-6">
                  {plan.popular && (
                    <div className="mb-4 inline-flex items-center rounded-full bg-slate-900 px-2.5 py-0.5 text-xs font-medium text-white">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-lg font-semibold text-slate-900">{plan.name}</h3>
                  <div className="mt-2 flex items-baseline">
                    <span className="text-3xl font-bold text-slate-900">
                      {plan.price === 0 ? 'Free' : formatCurrency(plan.price)}
                    </span>
                    {plan.price > 0 && <span className="ml-1 text-sm text-slate-500">/month</span>}
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{plan.description}</p>
                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-slate-600">
                        <svg className="h-5 w-5 flex-shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link href="/auth/register">
                      <Button className="w-full" variant={plan.popular ? 'default' : 'outline'}>
                        {plan.cta}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-slate-500">
            Success fees apply on closed deals: 2% for investment, 1.5% for acquisition, 1% for partnerships. Capped at R500K.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-slate-900 px-6 py-16 text-center sm:px-12">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Ready to list your business?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
              Join hundreds of South African SMEs already using Mzansi Marketplace to find investors, 
              buyers, and corporate partners.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/auth/register">
                <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                  Get Started Free
                </Button>
              </Link>
              <Link href="/dashboard/valuation">
                <Button size="lg" variant="outline" className="border-slate-600 text-white hover:bg-slate-800">
                  Try Valuation Tool
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white font-bold text-sm">
                  MM
                </div>
                <span className="text-lg font-bold text-slate-900">Mzansi Marketplace</span>
              </div>
              <p className="text-sm text-slate-500">
                The marketplace for African small businesses. List, value, and connect.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-3">Platform</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link href="/discover" className="hover:text-slate-900">Discover</Link></li>
                <li><Link href="/listings" className="hover:text-slate-900">Listings</Link></li>
                <li><Link href="/dashboard/valuation" className="hover:text-slate-900">Valuation</Link></li>
                <li><Link href="/dashboard" className="hover:text-slate-900">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-3">Company</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link href="#" className="hover:text-slate-900">About</Link></li>
                <li><Link href="#" className="hover:text-slate-900">Blog</Link></li>
                <li><Link href="#" className="hover:text-slate-900">Careers</Link></li>
                <li><Link href="#" className="hover:text-slate-900">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link href="#" className="hover:text-slate-900">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-slate-900">Terms of Service</Link></li>
                <li><Link href="#" className="hover:text-slate-900">Success Fee Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-200 text-center text-sm text-slate-500">
            © 2026 Mzansi Marketplace. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
