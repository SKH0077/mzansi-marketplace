import Link from 'next/link';
import { Business } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { formatCurrency, formatNumber, truncate } from '@/lib/utils';
import { SECTORS } from '@/lib/constants';

interface BusinessCardProps {
  business: Business;
}

export function BusinessCard({ business }: BusinessCardProps) {
  const sector = SECTORS.find((s) => s.value === business.sector);

  return (
    <Link href={`/discover/${business.slug}`}>
      <Card className="h-full transition-all hover:shadow-md hover:border-slate-300 cursor-pointer group">
        <CardContent className="p-5">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <Avatar
                fallback={business.name}
                size="lg"
                className="bg-slate-900 text-white"
              />
              <div>
                <h3 className="font-semibold text-slate-900 group-hover:text-slate-700">
                  {business.name}
                </h3>
                <p className="text-xs text-slate-500">
                  {business.location_city}, {business.location_province}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              {business.plan === 'premium' && (
                <Badge variant="info">Featured</Badge>
              )}
              {business.owner?.verification_tier !== 'basic' && (
                <Badge variant="success">Verified</Badge>
              )}
            </div>
          </div>

          <p className="text-sm text-slate-600 mb-4 line-clamp-2">
            {truncate(business.description, 140)}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="outline">{sector?.label ?? business.sector}</Badge>
            {business.black_owned && <Badge variant="outline">Black Owned</Badge>}
            {business.women_owned && <Badge variant="outline">Women Owned</Badge>}
            {business.youth_owned && <Badge variant="outline">Youth Owned</Badge>}
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100">
            <div>
              <p className="text-xs text-slate-500">Revenue</p>
              <p className="text-sm font-semibold text-slate-900">
                {business.annual_revenue ? formatCurrency(business.annual_revenue) : 'N/A'}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Employees</p>
              <p className="text-sm font-semibold text-slate-900">
                {business.employee_count ?? 'N/A'}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Growth</p>
              <p className="text-sm font-semibold text-emerald-600">
                {business.growth_rate ? `+${business.growth_rate}%` : 'N/A'}
              </p>
            </div>
          </div>

          {business.valuation_mid && (
            <div className="mt-4 pt-3 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Estimated Value</span>
                <span className="text-sm font-bold text-slate-900">
                  {formatCurrency(business.valuation_mid)}
                </span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
