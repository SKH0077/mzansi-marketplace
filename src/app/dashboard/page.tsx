'use client';

import Link from 'next/link';
import { Navbar } from '@/components/marketing/navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { mockBusinesses, mockListings, mockProfiles } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';

export default function DashboardPage() {
  const user = mockProfiles[0];
  const myBusinesses = mockBusinesses.filter((b) => b.owner_id === user.id);
  const myListings = mockListings.filter((l) => myBusinesses.some((b) => b.id === l.business_id));
  const totalViews = myBusinesses.reduce((sum, b) => sum + b.view_count, 0);

  const quickActions = [
    { label: 'Valuation Tool', href: '/dashboard/valuation', icon: 'M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z' },
    { label: 'New Listing', href: '/dashboard/listings/new', icon: 'M12 4v16m8-8H4' },
    { label: 'Progress Update', href: '/dashboard/updates', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { label: 'Get Verified', href: '/dashboard/verification', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="mt-2 text-slate-600">Welcome back, {user.full_name.split(' ')[0]}</p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          {[
            { label: 'My Businesses', value: myBusinesses.length.toString() },
            { label: 'Active Listings', value: myListings.length.toString() },
            { label: 'Total Views', value: totalViews.toString() },
            { label: 'Profile Completion', value: '75%' },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-5">
                <p className="text-sm text-slate-500">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quickActions.map((action) => (
              <Link key={action.label} href={action.href}>
                <Card className="hover:border-slate-300 hover:shadow-sm transition-all cursor-pointer h-full">
                  <CardContent className="p-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                      <svg className="h-5 w-5 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={action.icon} />
                      </svg>
                    </div>
                    <span className="font-medium text-slate-900">{action.label}</span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* My Businesses */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>My Businesses</CardTitle>
              <Link href="/dashboard/business">
                <Button variant="ghost" size="sm">Manage</Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {myBusinesses.map((business) => (
                <div key={business.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:bg-slate-50">
                  <div>
                    <Link href={`/discover/${business.slug}`} className="font-medium text-slate-900 hover:underline">
                      {business.name}
                    </Link>
                    <p className="text-xs text-slate-500">{business.location_city} • {business.sector}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-900">{formatCurrency(business.annual_revenue ?? 0)}</p>
                    <Badge variant={business.plan === 'premium' ? 'warning' : business.plan === 'growth' ? 'info' : 'default'} className="text-xs capitalize">
                      {business.plan}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* My Listings */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>My Listings</CardTitle>
              <Link href="/dashboard/listings">
                <Button variant="ghost" size="sm">View All</Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-4">
              {myListings.length > 0 ? (
                myListings.map((listing) => (
                  <div key={listing.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:bg-slate-50">
                    <div>
                      <Link href={`/listings/${listing.id}`} className="font-medium text-slate-900 hover:underline">
                        {listing.title}
                      </Link>
                      <p className="text-xs text-slate-500 capitalize">{listing.type} • {listing.status}</p>
                    </div>
                    {listing.ask_amount && (
                      <p className="text-sm font-semibold text-slate-900">{formatCurrency(listing.ask_amount)}</p>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-sm text-slate-500">No active listings yet.</p>
                  <Link href="/dashboard/listings/new">
                    <Button variant="outline" size="sm" className="mt-3">Create Listing</Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
