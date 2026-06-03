import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/marketing/navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { getListingById, mockListings } from '@/lib/mock-data';
import { LISTING_TYPES, SUCCESS_FEES } from '@/lib/constants';
import { formatCurrency, formatRelativeTime, formatDate } from '@/lib/utils';

export function generateStaticParams() {
  return mockListings.map((l) => ({ id: l.id }));
}

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ListingDetailPage({ params }: Props) {
  const { id } = await params;
  const listing = getListingById(id);
  if (!listing) return notFound();

  const typeInfo = LISTING_TYPES.find((t) => t.value === listing.type);
  const business = listing.business;
  if (!business) return notFound();

  const successFeeRate = SUCCESS_FEES[listing.type as keyof typeof SUCCESS_FEES] as number;
  const estimatedFee = listing.ask_amount ? Math.min(listing.ask_amount * successFeeRate, SUCCESS_FEES.max_fee) : 0;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link href="/listings" className="text-sm text-slate-500 hover:text-slate-900 mb-6 inline-flex items-center gap-1">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Listings
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <Badge variant={listing.type === 'investment' ? 'info' : listing.type === 'acquisition' ? 'success' : 'default'}>
                  {typeInfo?.label}
                </Badge>
                {listing.is_featured && <Badge variant="warning">Featured</Badge>}
                <span className="text-sm text-slate-400 ml-auto">{formatRelativeTime(listing.created_at)}</span>
              </div>
              <h1 className="text-3xl font-bold text-slate-900 mb-4">{listing.title}</h1>
              <p className="text-slate-700 leading-relaxed">{listing.description}</p>
            </div>

            {listing.ask_amount && (
              <Card>
                <CardHeader><CardTitle>Deal Terms</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-500">Asking Amount</p>
                      <p className="text-2xl font-bold text-slate-900">{formatCurrency(listing.ask_amount)}</p>
                    </div>
                    {listing.ask_equity && (
                      <div>
                        <p className="text-xs text-slate-500">Equity Offered</p>
                        <p className="text-2xl font-bold text-slate-900">{listing.ask_equity}%</p>
                      </div>
                    )}
                    {listing.minimum_investment && (
                      <div>
                        <p className="text-xs text-slate-500">Minimum Investment</p>
                        <p className="text-sm font-semibold text-slate-900">{formatCurrency(listing.minimum_investment)}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-xs text-slate-500">Platform Fee</p>
                      <p className="text-sm font-semibold text-slate-900">{(successFeeRate * 100).toFixed(1)}% (capped at {formatCurrency(SUCCESS_FEES.max_fee)})</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500">Estimated platform fee on this deal</span>
                    <span className="text-sm font-semibold text-slate-900">{formatCurrency(estimatedFee)}</span>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader><CardTitle>About the Business</CardTitle></CardHeader>
              <CardContent>
                <div className="flex items-start gap-4 mb-4">
                  <Avatar fallback={business.name} size="lg" className="bg-slate-900 text-white" />
                  <div>
                    <Link href={`/discover/${business.slug}`} className="font-semibold text-slate-900 hover:underline">
                      {business.name}
                    </Link>
                    <p className="text-sm text-slate-600">{business.description}</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-slate-100">
                  <div><p className="text-xs text-slate-500">Revenue</p><p className="text-sm font-semibold">{business.annual_revenue ? formatCurrency(business.annual_revenue) : 'N/A'}</p></div>
                  <div><p className="text-xs text-slate-500">Employees</p><p className="text-sm font-semibold">{business.employee_count ?? 'N/A'}</p></div>
                  <div><p className="text-xs text-slate-500">Growth</p><p className="text-sm font-semibold text-emerald-600">{business.growth_rate ? `+${business.growth_rate}%` : 'N/A'}</p></div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Interested?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full">Express Interest</Button>
                <Button variant="outline" className="w-full">Request NDA</Button>
                <Button variant="ghost" className="w-full">Save for Later</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Business Valuation</CardTitle></CardHeader>
              <CardContent>
                {business.valuation_mid ? (
                  <div className="text-center">
                    <p className="text-3xl font-bold text-slate-900">{formatCurrency(business.valuation_mid)}</p>
                    <p className="text-sm text-slate-500 mt-1">{formatCurrency(business.valuation_low ?? 0)} - {formatCurrency(business.valuation_high ?? 0)}</p>
                  </div>
                ) : (
                  <p className="text-sm text-slate-500 text-center">No valuation available</p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Listing Details</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm"><span className="text-slate-500">Listed</span><span className="text-slate-900">{formatDate(listing.created_at)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-slate-500">Status</span><Badge variant="success" className="capitalize">{listing.status}</Badge></div>
                <div className="flex justify-between text-sm"><span className="text-slate-500">Type</span><span className="text-slate-900">{typeInfo?.label}</span></div>
                <div className="flex justify-between text-sm"><span className="text-slate-500">Views</span><span className="text-slate-900">{business.view_count}</span></div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
