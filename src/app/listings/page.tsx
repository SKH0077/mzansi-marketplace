'use client';

import { useState, useMemo } from 'react';
import { Navbar } from '@/components/marketing/navbar';
import { ListingCard } from '@/components/listings/listing-card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { mockListings, getActiveListings } from '@/lib/mock-data';
import { LISTING_TYPES, PROVINCES, SECTORS } from '@/lib/constants';

export default function ListingsPage() {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [province, setProvince] = useState('');
  const [sector, setSector] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const activeListings = getActiveListings();

  const filtered = useMemo(() => {
    let result = [...activeListings];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.description.toLowerCase().includes(q) ||
          l.business?.name.toLowerCase().includes(q)
      );
    }

    if (type) {
      result = result.filter((l) => l.type === type);
    }

    if (province) {
      result = result.filter((l) => l.business?.location_province === province);
    }

    if (sector) {
      result = result.filter((l) => l.business?.sector === sector);
    }

    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        break;
      case 'highest':
        result.sort((a, b) => (b.ask_amount ?? 0) - (a.ask_amount ?? 0));
        break;
      case 'lowest':
        result.sort((a, b) => (a.ask_amount ?? Infinity) - (b.ask_amount ?? Infinity));
        break;
    }

    return result;
  }, [search, type, province, sector, sortBy, activeListings]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">All Listings</h1>
          <p className="mt-2 text-slate-600">
            Investment opportunities, businesses for sale, partnerships, and procurement listings.
          </p>
        </div>

        <div className="mb-8 rounded-xl bg-white p-4 shadow-sm border border-slate-200">
          <div className="grid gap-4 md:grid-cols-5">
            <Input
              placeholder="Search listings..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Select
              label="Type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              options={[{ value: '', label: 'All Types' }, ...LISTING_TYPES.map((t) => ({ value: t.value, label: t.label }))]}
            />
            <Select
              label="Province"
              value={province}
              onChange={(e) => setProvince(e.target.value)}
              options={[{ value: '', label: 'All Provinces' }, ...PROVINCES.map((p) => ({ value: p, label: p }))]}
            />
            <Select
              label="Sector"
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              options={[{ value: '', label: 'All Sectors' }, ...SECTORS.map((s) => ({ value: s.value, label: s.label }))]}
            />
            <Select
              label="Sort By"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              options={[
                { value: 'newest', label: 'Newest First' },
                { value: 'highest', label: 'Highest Ask' },
                { value: 'lowest', label: 'Lowest Ask' },
              ]}
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => { setSearch(''); setType(''); setProvince(''); setSector(''); setSortBy('newest'); }}
              className="text-sm text-slate-500 hover:text-slate-900 underline"
            >
              Clear all filters
            </button>
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Showing {filtered.length} listing{filtered.length !== 1 ? 's' : ''}
          </p>
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-white p-12 text-center border border-slate-200">
            <p className="text-lg font-medium text-slate-900">No listings found</p>
            <p className="mt-2 text-slate-600">Try adjusting your search or filters.</p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => { setSearch(''); setType(''); setProvince(''); setSector(''); }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
