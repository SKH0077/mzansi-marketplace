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
import { mockBusinesses, mockProfiles, mockUpdates, getBusinessUpdates } from '@/lib/mock-data';
import { formatDate } from '@/lib/utils';

const PROGRESS_TYPES = [
  { value: 'milestone', label: 'Milestone' },
  { value: 'financial', label: 'Financial Update' },
  { value: 'award', label: 'Award / Recognition' },
  { value: 'team', label: 'Team Update' },
  { value: 'product', label: 'Product Launch' },
];

export default function UpdatesPage() {
  const user = mockProfiles[0];
  const myBusinesses = mockBusinesses.filter((b) => b.owner_id === user.id);
  const [selectedBusiness, setSelectedBusiness] = useState(myBusinesses[0]?.id ?? '');
  const updates = getBusinessUpdates(selectedBusiness);

  const [form, setForm] = useState({
    type: 'milestone',
    title: '',
    content: '',
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Progress Updates</h1>
          <p className="mt-2 text-slate-600">Share milestones and build credibility with potential investors.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <Card>
              <CardHeader><CardTitle>Post Update</CardTitle></CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <Select
                    label="Business"
                    value={selectedBusiness}
                    onChange={(e) => setSelectedBusiness(e.target.value)}
                    options={myBusinesses.map((b) => ({ value: b.id, label: b.name }))}
                  />
                  <Select
                    label="Update Type"
                    value={form.type}
                    onChange={(e) => setForm((prev) => ({ ...prev, type: e.target.value }))}
                    options={PROGRESS_TYPES}
                  />
                  <Input
                    label="Title"
                    value={form.title}
                    onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g., Opened new branch in Pretoria"
                    required
                  />
                  <Textarea
                    label="Details"
                    value={form.content}
                    onChange={(e) => setForm((prev) => ({ ...prev, content: e.target.value }))}
                    placeholder="Share the details of this update..."
                    rows={4}
                  />
                  <Button type="submit" className="w-full">Post Update</Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader><CardTitle>Recent Updates</CardTitle></CardHeader>
              <CardContent>
                {updates.length > 0 ? (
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
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-sm text-slate-500 py-8">No updates yet. Share your first milestone!</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
