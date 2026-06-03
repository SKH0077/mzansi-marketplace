'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/marketing/navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { mockBusinesses, mockProfiles } from '@/lib/mock-data';
import { LISTING_TYPES } from '@/lib/constants';

export default function NewListingPage() {
  const user = mockProfiles[0];
  const myBusinesses = mockBusinesses.filter((b) => b.owner_id === user.id);

  const [form, setForm] = useState({
    business_id: myBusinesses[0]?.id ?? '',
    type: 'investment',
    title: '',
    description: '',
    ask_amount: '',
    ask_equity: '',
    minimum_investment: '',
  });

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Create New Listing</h1>
          <p className="mt-2 text-slate-600">List your business for investment, acquisition, partnership, or procurement.</p>
        </div>

        <form className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Listing Details</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <Select
                label="Business"
                value={form.business_id}
                onChange={(e) => updateField('business_id', e.target.value)}
                options={myBusinesses.map((b) => ({ value: b.id, label: b.name }))}
                required
              />
              <Select
                label="Listing Type"
                value={form.type}
                onChange={(e) => updateField('type', e.target.value)}
                options={LISTING_TYPES.map((t) => ({ value: t.value, label: t.label }))}
                required
              />
              <Input
                label="Title"
                value={form.title}
                onChange={(e) => updateField('title', e.target.value)}
                placeholder="e.g., Seeking R2M Seed Round for 20% Equity"
                required
              />
              <Textarea
                label="Description"
                value={form.description}
                onChange={(e) => updateField('description', e.target.value)}
                placeholder="Describe what you are offering and what you are looking for..."
                rows={5}
                required
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Deal Terms</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Asking Amount (ZAR)"
                  type="number"
                  value={form.ask_amount}
                  onChange={(e) => updateField('ask_amount', e.target.value)}
                  placeholder="e.g. 2000000"
                />
                <Input
                  label="Equity % (if applicable)"
                  type="number"
                  value={form.ask_equity}
                  onChange={(e) => updateField('ask_equity', e.target.value)}
                  placeholder="e.g. 20"
                />
              </div>
              <Input
                label="Minimum Investment (ZAR)"
                type="number"
                value={form.minimum_investment}
                onChange={(e) => updateField('minimum_investment', e.target.value)}
                placeholder="e.g. 500000"
              />
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button type="submit" size="lg">Publish Listing</Button>
            <Link href="/dashboard/listings">
              <Button variant="outline" size="lg">Cancel</Button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
