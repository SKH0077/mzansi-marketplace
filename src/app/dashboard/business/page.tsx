'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/marketing/navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { mockBusinesses, mockProfiles } from '@/lib/mock-data';
import { PROVINCES, SECTORS, BEE_LEVELS } from '@/lib/constants';
import { formatCurrency } from '@/lib/utils';

export default function MyBusinessPage() {
  const user = mockProfiles[0];
  const business = mockBusinesses.find((b) => b.owner_id === user.id);

  const [form, setForm] = useState({
    name: business?.name ?? '',
    description: business?.description ?? '',
    sector: business?.sector ?? '',
    location_province: business?.location_province ?? '',
    location_city: business?.location_city ?? '',
    website: business?.website ?? '',
    year_established: business?.year_established?.toString() ?? '',
    employee_count: business?.employee_count?.toString() ?? '',
    annual_revenue: business?.annual_revenue?.toString() ?? '',
    annual_ebitda: business?.annual_ebitda?.toString() ?? '',
    growth_rate: business?.growth_rate?.toString() ?? '',
    bee_level: business?.bee_level ?? '',
    black_owned: business?.black_owned ?? false,
    women_owned: business?.women_owned ?? false,
    youth_owned: business?.youth_owned ?? false,
  });

  const updateField = (field: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const filledFields = Object.values(form).filter((v) => v !== '' && v !== false).length;
  const totalFields = Object.keys(form).length;
  const progress = Math.round((filledFields / totalFields) * 100);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">My Business Profile</h1>
          <p className="mt-2 text-slate-600">Update your business information to improve discoverability.</p>
        </div>

        <Card className="mb-6">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-700">Profile Completion</span>
              <span className="text-sm font-bold text-slate-900">{progress}%</span>
            </div>
            <Progress value={progress} />
            <p className="text-xs text-slate-500 mt-2">
              Complete your profile to unlock verification and improve search ranking.
            </p>
          </CardContent>
        </Card>

        <form className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Basic Information</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <Input
                label="Business Name"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                required
              />
              <Textarea
                label="Description"
                value={form.description}
                onChange={(e) => updateField('description', e.target.value)}
                rows={4}
                required
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <Select
                  label="Sector"
                  value={form.sector}
                  onChange={(e) => updateField('sector', e.target.value)}
                  options={[{ value: '', label: 'Select sector' }, ...SECTORS.map((s) => ({ value: s.value, label: s.label }))]}
                  required
                />
                <Input
                  label="Website"
                  value={form.website}
                  onChange={(e) => updateField('website', e.target.value)}
                  placeholder="https://..."
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Location</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Select
                  label="Province"
                  value={form.location_province}
                  onChange={(e) => updateField('location_province', e.target.value)}
                  options={[{ value: '', label: 'Select province' }, ...PROVINCES.map((p) => ({ value: p, label: p }))]}
                  required
                />
                <Input
                  label="City"
                  value={form.location_city}
                  onChange={(e) => updateField('location_city', e.target.value)}
                  required
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Financials</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Annual Revenue (ZAR)"
                  type="number"
                  value={form.annual_revenue}
                  onChange={(e) => updateField('annual_revenue', e.target.value)}
                />
                <Input
                  label="Annual EBITDA (ZAR)"
                  type="number"
                  value={form.annual_ebitda}
                  onChange={(e) => updateField('annual_ebitda', e.target.value)}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <Input
                  label="Year Established"
                  type="number"
                  value={form.year_established}
                  onChange={(e) => updateField('year_established', e.target.value)}
                />
                <Input
                  label="Employee Count"
                  type="number"
                  value={form.employee_count}
                  onChange={(e) => updateField('employee_count', e.target.value)}
                />
                <Input
                  label="Growth Rate (%)"
                  type="number"
                  value={form.growth_rate}
                  onChange={(e) => updateField('growth_rate', e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Ownership & BEE</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <Select
                label="BEE Level"
                value={form.bee_level}
                onChange={(e) => updateField('bee_level', e.target.value)}
                options={[{ value: '', label: 'Select BEE level' }, ...BEE_LEVELS.map((b) => ({ value: b.value, label: b.label }))]}
              />
              <div className="flex flex-wrap gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.black_owned}
                    onChange={(e) => updateField('black_owned', e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  <span className="text-sm text-slate-700">Black Owned</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.women_owned}
                    onChange={(e) => updateField('women_owned', e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  <span className="text-sm text-slate-700">Women Owned</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.youth_owned}
                    onChange={(e) => updateField('youth_owned', e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  <span className="text-sm text-slate-700">Youth Owned</span>
                </label>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button type="submit" size="lg">Save Changes</Button>
            <Link href="/dashboard">
              <Button variant="outline" size="lg">Cancel</Button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
