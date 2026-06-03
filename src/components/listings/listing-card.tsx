import Link from 'next/link';
import { Listing } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { formatCurrency, formatRelativeTime, truncate } from '@/lib/utils';
import { LISTING_TYPES } from '@/lib/constants';

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  const typeInfo = LISTING_TYPES.find((t) => t.value === listing.type);
  const business = listing.business;
  if (!business) return null;

  return (
    <Link href={`/listings/${listing.id}`}>
      <Card className="h-full transition-all hover:shadow-md hover:border-slate-300 cursor-pointer group">
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-3">
            <Badge variant={listing.type === 'investment' ? 'info' : listing.type === 'acquisition' ? 'success' : 'default'}>
              {typeInfo?.label}
            </Badge>
            {listing.is_featured && (
              <Badge variant="warning">Featured</Badge>
            )}
          </div>

          <h3 className="font-semibold text-slate-900 mb-2 group-hover:text-slate-700">
            {listing.title}
          </h3>

          <p className="text-sm text-slate-600 mb-4 line-clamp-2">
            {truncate(listing.description, 160)}
          </p>

          {listing.ask_amount && (
            <div className="mb-4 p-3 bg-slate-50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Asking</span>
                <span className="text-lg font-bold text-slate-900">
                  {formatCurrency(listing.ask_amount)}
                </span>
              </div>
              {listing.ask_equity && (
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-slate-500">Equity Offered</span>
                  <span className="text-sm font-medium text-slate-700">
                    {listing.ask_equity}%
                  </span>
                </div>
              )}
            </div>
          )}

          <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
            <Avatar fallback={business.name} size="sm" className="bg-slate-800 text-white" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">{business.name}</p>
              <p className="text-xs text-slate-500">
                {business.location_city} • {formatRelativeTime(listing.created_at)}
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs text-slate-400">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              {business.view_count}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
