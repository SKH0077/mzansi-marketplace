'use client';

import Link from 'next/link';
import { Navbar } from '@/components/marketing/navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockBusinesses, mockListings, mockProfiles } from '@/lib/mock-data';
import { LISTING_TYPES } from '@/lib/constants';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function MyListingsPage() {
  const user = mockProfiles[0];
  const myBusinesses = mockBusinesses.filter((b) => b.owner_id === user.id);
  const myListings = mockListings.filter((l) => myBusinesses.some((b) => b.id === l.business_id));

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">My Listings</h1>
            <p className="mt-2 text-slate-600">Manage your active and past listings.</p>
          </div>
          <Link href="/dashboard/listings/new">
            <Button>Create New Listing</Button>
          </Link>
        </div>

        <div className="space-y-4">
          {myListings.map((listing) => {
            const typeInfo = LISTING_TYPES.find((t) => t.value === listing.type);
            return (
              <Card key={listing.id}>
                <CardContent className="p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant={listing.type === 'investment' ? 'info' : listing.type === 'acquisition' ? 'success' : 'default'}>
                          {typeInfo?.label}
                        </Badge>
                        <Badge variant="outline" className="capitalize">{listing.status}</Badge>
                      </div>
                      <h3 className="font-semibold text-slate-900">{listing.title}</h3>
                      <p className="text-sm text-slate-500 mt-1">
                        {listing.business?.name} • Listed {formatDate(listing.created_at)}
                      </p>
                    </div>
                    <div className="text-right">
                      {listing.ask_amount && (
                        <p className="text-lg font-bold text-slate-900">{formatCurrency(listing.ask_amount)}</p>
                      )}
                      <div className="flex gap-2 mt-2">
                        <Link href={`/listings/${listing.id}`}>
                          <Button variant="outline" size="sm">View</Button>
                        </Link>
                        <Button variant="ghost" size="sm">Edit</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}

          {myListings.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <p className="text-lg font-medium text-slate-900">No listings yet</p>
                <p className="text-slate-600 mt-2">Create your first listing to attract investors and buyers.</p>
                <Link href="/dashboard/listings/new">
                  <Button className="mt-4">Create Listing</Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
