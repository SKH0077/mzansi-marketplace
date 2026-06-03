'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/marketing/navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { calculateValuation, getValuationConfidenceLabel, getValuationConfidenceColor } from '@/lib/valuation';
import { SECTORS } from '@/lib/constants';
import { formatCurrency } from '@/lib/utils';
import { ValuationResult } from '@/types';

export default function ValuationPage() {
  const [result, setResult] = useState<ValuationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    annual_revenue: '',
    annual_ebitda: '',
    sector: '',
    employee_count: '',
    growth_rate: '',
    years_established: '',
    asset_value: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const res = calculateValuation({
        annual_revenue: Number(form.annual_revenue) || 0,
        annual_ebitda: Number(form.annual_ebitda) || 0,
        sector: form.sector,
        employee_count: Number(form.employee_count) || 0,
        growth_rate: Number(form.growth_rate) || 0,
        years_established: Number(form.years_established) || 0,
        asset_value: Number(form.asset_value) || 0,
      });
      setResult(res);
      setLoading(false);
    }, 600);
  };

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setResult(null);
  };

  const completionScore = Object.values(form).filter((v) => v !== '').length;
  const completionPercent = (completionScore / 6) * 100;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Business Valuation Tool</h1>
          <p className="mt-2 text-slate-600">
            Get an instant estimate of what your business is worth using industry-standard methods.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Enter Your Business Details</CardTitle>
                <CardDescription>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm">Data completeness</span>
                    <span className="text-sm font-medium">{Math.round(completionPercent)}%</span>
                  </div>
                  <Progress value={completionPercent} className="mt-2" />
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="Annual Revenue (ZAR)"
                      type="number"
                      placeholder="e.g. 1500000"
                      value={form.annual_revenue}
                      onChange={(e) => updateField('annual_revenue', e.target.value)}
                      required
                    />
                    <Input
                      label="Annual EBITDA (ZAR)"
                      type="number"
                      placeholder="e.g. 250000"
                      value={form.annual_ebitda}
                      onChange={(e) => updateField('annual_ebitda', e.target.value)}
                      required
                    />
                  </div>

                  <Select
                    label="Sector"
                    value={form.sector}
                    onChange={(e) => updateField('sector', e.target.value)}
                    options={[{ value: '', label: 'Select a sector' }, ...SECTORS.map((s) => ({ value: s.value, label: s.label }))]}
                    required
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="Employee Count"
                      type="number"
                      placeholder="e.g. 12"
                      value={form.employee_count}
                      onChange={(e) => updateField('employee_count', e.target.value)}
                      required
                    />
                    <Input
                      label="Annual Growth Rate (%)"
                      type="number"
                      placeholder="e.g. 35"
                      value={form.growth_rate}
                      onChange={(e) => updateField('growth_rate', e.target.value)}
                      required
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="Years Established"
                      type="number"
                      placeholder="e.g. 5"
                      value={form.years_established}
                      onChange={(e) => updateField('years_established', e.target.value)}
                      required
                    />
                    <Input
                      label="Asset Value (optional)"
                      type="number"
                      placeholder="e.g. 500000"
                      value={form.asset_value}
                      onChange={(e) => updateField('asset_value', e.target.value)}
                    />
                  </div>

                  <Button type="submit" className="w-full" isLoading={loading} size="lg">
                    Calculate Valuation
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="mt-6 rounded-lg bg-amber-50 border border-amber-200 p-4">
              <div className="flex gap-3">
                <svg className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="text-sm font-medium text-amber-800">Important Disclaimer</p>
                  <p className="text-sm text-amber-700 mt-1">
                    This tool provides an estimate based on simplified methodologies. For a professional 
                    valuation suitable for transactions, consider our verified valuation service (R5,000) 
                    or consult a chartered accountant.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            {result ? (
              <div className="space-y-6">
                <Card className="border-slate-900">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Your Estimated Valuation</CardTitle>
                      <Badge className={getValuationConfidenceColor(result.confidence)}>
                        {getValuationConfidenceLabel(result.confidence)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center mb-6">
                      <p className="text-sm text-slate-500 mb-1">Most Likely Value</p>
                      <p className="text-5xl font-bold text-slate-900">{formatCurrency(result.mid)}</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-slate-500">Conservative</span>
                          <span className="font-semibold text-slate-900">{formatCurrency(result.low)}</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                          <div className="h-full bg-slate-400 rounded-full" style={{ width: '33%' }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-slate-500">Base Case</span>
                          <span className="font-semibold text-slate-900">{formatCurrency(result.mid)}</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                          <div className="h-full bg-slate-900 rounded-full" style={{ width: '66%' }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-slate-500">Optimistic</span>
                          <span className="font-semibold text-slate-900">{formatCurrency(result.high)}</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: '100%' }} />
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-slate-100">
                      <p className="text-sm text-slate-500 mb-1">Method Used</p>
                      <p className="text-sm font-medium text-slate-900">{result.method}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader><CardTitle>What Next?</CardTitle></CardHeader>
                  <CardContent className="space-y-3">
                    <Link href="/dashboard/business">
                      <Button className="w-full">Create Business Profile</Button>
                    </Link>
                    <Link href="/dashboard/listings/new">
                      <Button variant="outline" className="w-full">Create a Listing</Button>
                    </Link>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card className="h-full flex items-center justify-center">
                <CardContent className="text-center py-16">
                  <div className="mx-auto h-16 w-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                    <svg className="h-8 w-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">No valuation yet</h3>
                  <p className="text-sm text-slate-500 mt-1 max-w-xs mx-auto">
                    Fill in your business details and click "Calculate Valuation" to get an instant estimate.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
