import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/marketing/navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { getBusinessBySlug, getBusinessListings, getBusinessUpdates, mockBusinesses } from '@/lib/mock-data';
import { SECTORS, BEE_LEVELS, LISTING_TYPES } from '@/lib/constants';
import { formatCurrency, formatDate, formatRelativeTime } from '@/lib/utils';

export function generateStaticParams() {
  return mockBusinesses.map((b) => ({ slug: b.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function BusinessDetailPage({ params }: Props) {
  const { slug } = await params;
  const business = getBusinessBySlug(slug);
  if (!business) return notFound();

  const listings = getBusinessListings(business.id);
  const updates = getBusinessUpdates(business.id);
  const sector = SECTORS.find((s) => s.value === business.sector);
  const beeLevel = BEE_LEVELS.find((b) => b.value === business.bee_level);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link href="/discover" className="text-sm text-slate-500 hover:text-slate-900 mb-6 inline-flex items-center gap-1">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Discover
        </Link>

        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex items-start gap-4">
              <Avatar fallback={business.name} size="xl" className="bg-slate-900 text-white" />
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <h1 className="text-3xl font-bold text-slate-900">{business.name}</h1>
                  {business.owner?.verification_tier !== 'basic' && <Badge variant="success">Verified</Badge>}
                </div>
                <p className="text-slate-600">{sector?.label} • {business.location_city}, {business.location_province}</p>
                {business.website && (
                  <a href={business.website} target="_blank" rel="noopener noreferrer" className="text-sm text-sky-600 hover:underline mt-1 inline-block">
                    {business.website.replace('https://', '')}
                  </a>
                )}
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline">Save</Button>
              <Button>Contact Owner</Button>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader><CardTitle>About</CardTitle></CardHeader>
              <CardContent><p className="text-slate-700 leading-relaxed">{business.description}</p></CardContent>
            </Card>

            {listings.length > 0 && (
              <Card>
                <CardHeader><CardTitle>Active Listings</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {listings.map((listing) => {
                    const typeInfo = LISTING_TYPES.find((t) => t.value === listing.type);
                    return (
                      <Link key={listing.id} href={`/listings/${listing.id}`}>
                        <div className="rounded-lg border border-slate-200 p-4 hover:border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer">
                          <div className="flex items-center justify-between mb-2">
                            <Badge variant={listing.type === 'investment' ? 'info' : listing.type === 'acquisition' ? 'success' : 'default'}>
                              {typeInfo?.label}
                            </Badge>
                            <span className="text-xs text-slate-400">{formatRelativeTime(listing.created_at)}</span>
                          </div>
                          <h4 className="font-medium text-slate-900">{listing.title}</h4>
                          {listing.ask_amount && (
                            <p className="mt-1 text-sm font-semibold text-slate-900">
                              {formatCurrency(listing.ask_amount)}{listing.ask_equity && ` for ${listing.ask_equity}% equity`}
                            </p>
                          )}
                        </div>
                      </Link>
                    );
                  })}
                </CardContent>
              </Card>
            )}

            {updates.length > 0 && (
              <Card>
                <CardHeader><CardTitle>Progress & Updates</CardTitle></CardHeader>
                <CardContent>
                  <div className="relative border-l-2 border-slate-200 ml-3 space-y-6">
                    {updates.map((update) => (
                      <div key={update.id} className="relative pl-6">
                        <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full bg-slate-900 border-2 border-white" />
                        <div className="flex items-center gap-2 mb-1">
                          <Badge variant="outline" className="text-xs capitalize">{update.type}</Badge>
                          <span className="text-xs text-slate-400">{formatDate(update.created_at)}</span>
                        </div>
                        <h4 className="font-medium text-slate-900">{update.title}</h4>
                        {update.content && <p className="mt-1 text-sm text-slate-600">{update.content}</p>}
                        {update.metrics && Object.keys(update.metrics).length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-3">
                            {Object.entries(update.metrics).map(([key, value]) => (
                              <div key={key} className="rounded-md bg-slate-50 px-3 py-1.5">
                                <span className="text-xs text-slate-500 capitalize">{key}</span>
                                <p className="text-sm font-semibold text-slate-900">{typeof value === 'number' && value > 1000 ? formatCurrency(value) : value}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader><CardTitle>Business Overview</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div><p className="text-xs text-slate-500">Year Established</p><p className="text-sm font-semibold text-slate-900">{business.year_established ?? 'N/A'}</p></div>
                  <div><p className="text-xs text-slate-500">Employees</p><p className="text-sm font-semibold text-slate-900">{business.employee_count ?? 'N/A'}</p></div>
                  <div><p className="text-xs text-slate-500">Annual Revenue</p><p className="text-sm font-semibold text-slate-900">{business.annual_revenue ? formatCurrency(business.annual_revenue) : 'N/A'}</p></div>
                  <div><p className="text-xs text-slate-500">Annual EBITDA</p><p className="text-sm font-semibold text-slate-900">{business.annual_ebitda ? formatCurrency(business.annual_ebitda) : 'N/A'}</p></div>
                  <div><p className="text-xs text-slate-500">Growth Rate</p><p className="text-sm font-semibold text-emerald-600">{business.growth_rate ? `+${business.growth_rate}%` : 'N/A'}</p></div>
                  <div><p className="text-xs text-slate-500">BEE Level</p><p className="text-sm font-semibold text-slate-900">{beeLevel?.label ?? 'N/A'}</p></div>
                </div>
                <Separator />
                <div className="flex flex-wrap gap-2">
                  {business.black_owned && <Badge variant="success">100% Black Owned</Badge>}
                  {business.women_owned && <Badge variant="info">Women Owned</Badge>}
                  {business.youth_owned && <Badge variant="warning">Youth Owned</Badge>}
                </div>
              </CardContent>
            </Card>

            {business.valuation_mid && (
              <Card>
                <CardHeader><CardTitle>Estimated Valuation</CardTitle></CardHeader>
                <CardContent>
                  <div className="text-center mb-4">
                    <p className="text-3xl font-bold text-slate-900">{formatCurrency(business.valuation_mid)}</p>
                    <p className="text-sm text-slate-500 mt-1">Range: {formatCurrency(business.valuation_low ?? 0)} - {formatCurrency(business.valuation_high ?? 0)}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-500">Confidence</span>
                      <Badge variant={business.valuation_confidence === 'high' ? 'success' : business.valuation_confidence === 'medium' ? 'warning' : 'error'} className="capitalize">{business.valuation_confidence}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {business.owner && (
              <Card>
                <CardHeader><CardTitle>Owner</CardTitle></CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <Avatar fallback={business.owner.full_name} size="md" className="bg-slate-800 text-white" />
                    <div>
                      <p className="font-medium text-slate-900">{business.owner.full_name}</p>
                      <p className="text-xs text-slate-500">Member since {formatDate(business.owner.created_at)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
