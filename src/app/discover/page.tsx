'use client';

import { useState, useMemo } from 'react';
import { Navbar } from '@/components/marketing/navbar';
import { BusinessCard } from '@/components/business/business-card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { mockBusinesses } from '@/lib/mock-data';
import { PROVINCES, SECTORS } from '@/lib/constants';

export default function DiscoverPage() {
  const [search, setSearch] = useState('');
  const [province, setProvince] = useState('');
  const [sector, setSector] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const filtered = useMemo(() => {
    let result = [...mockBusinesses];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.description.toLowerCase().includes(q) ||
          b.sector.toLowerCase().includes(q) ||
          b.location_city.toLowerCase().includes(q)
      );
    }

    if (province) {
      result = result.filter((b) => b.location_province === province);
    }

    if (sector) {
      result = result.filter((b) => b.sector === sector);
    }

    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        break;
      case 'revenue':
        result.sort((a, b) => (b.annual_revenue ?? 0) - (a.annual_revenue ?? 0));
        break;
      case 'growth':
        result.sort((a, b) => (b.growth_rate ?? 0) - (a.growth_rate ?? 0));
        break;
      case 'views':
        result.sort((a, b) => b.view_count - a.view_count);
        break;
    }

    return result;
  }, [search, province, sector, sortBy]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Discover Businesses</h1>
          <p className="mt-2 text-slate-600">
            Browse South African SMEs looking for investment, acquisition, and partnerships.
          </p>
        </div>

        <div className="mb-8 rounded-xl bg-white p-4 shadow-sm border border-slate-200">
          <div className="grid gap-4 md:grid-cols-4">
            <Input
              placeholder="Search businesses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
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
                { value: 'revenue', label: 'Highest Revenue' },
                { value: 'growth', label: 'Fastest Growing' },
                { value: 'views', label: 'Most Viewed' },
              ]}
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              onClick={() => { setSearch(''); setProvince(''); setSector(''); setSortBy('newest'); }}
              className="text-sm text-slate-500 hover:text-slate-900 underline"
            >
              Clear all filters
            </button>
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Showing {filtered.length} business{filtered.length !== 1 ? 'es' : ''}
          </p>
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl bg-white p-12 text-center border border-slate-200">
            <p className="text-lg font-medium text-slate-900">No businesses found</p>
            <p className="mt-2 text-slate-600">Try adjusting your search or filters.</p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => { setSearch(''); setProvince(''); setSector(''); }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
