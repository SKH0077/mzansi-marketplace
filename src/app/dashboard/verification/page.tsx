'use client';

import { Navbar } from '@/components/marketing/navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { VERIFICATION_COSTS } from '@/lib/constants';
import { formatCurrency } from '@/lib/utils';

const tiers = [
  {
    id: 'basic',
    name: 'Basic',
    cost: 0,
    description: 'Email and phone verified. Standard listing visibility.',
    features: ['Email verification', 'Phone verification', 'Standard search ranking'],
    current: true,
  },
  {
    id: 'verified',
    name: 'Verified',
    cost: VERIFICATION_COSTS.verified,
    description: 'Identity and business registration confirmed. Boosted trust.',
    features: ['ID document verification', 'Business registration check', 'Proof of address', 'Verified badge', 'Higher search ranking'],
    current: false,
  },
  {
    id: 'financially_reviewed',
    name: 'Financially Reviewed',
    cost: VERIFICATION_COSTS.financially_reviewed,
    description: 'Financial statements reviewed by a certified accountant.',
    features: ['Everything in Verified', 'Accountant-reviewed financials', 'Credibility boost', 'Priority in investor searches'],
    current: false,
  },
  {
    id: 'due_diligence_ready',
    name: 'Due Diligence Ready',
    cost: VERIFICATION_COSTS.due_diligence_ready,
    description: 'Full due diligence package ready for serious buyers.',
    features: ['Everything in Financially Reviewed', 'Full DD package', 'Legal structure review', 'Tax clearance verification', 'Top search ranking'],
    current: false,
  },
];

export default function VerificationPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Verification & Trust</h1>
          <p className="mt-2 text-slate-600">
            Build credibility with investors and buyers by verifying your identity and business.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {tiers.map((tier) => (
            <Card key={tier.id} className={tier.current ? 'border-slate-900 ring-1 ring-slate-900' : ''}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{tier.name}</CardTitle>
                  {tier.current && <Badge>Current</Badge>}
                </div>
                <CardDescription className="mt-2">{tier.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <span className="text-2xl font-bold text-slate-900">
                    {tier.cost === 0 ? 'Free' : formatCurrency(tier.cost)}
                  </span>
                </div>
                <ul className="space-y-2">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-slate-600">
                      <svg className="h-5 w-5 flex-shrink-0 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                {!tier.current && (
                  <Button className="w-full mt-6" variant={tier.id === 'verified' ? 'default' : 'outline'}>
                    Upgrade
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8">
          <CardHeader><CardTitle>Required Documents</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'ID Document', required: true, status: 'approved' },
                { name: 'Business Registration (CIPC)', required: true, status: 'pending' },
                { name: 'Proof of Address', required: true, status: 'pending' },
                { name: 'Tax Clearance Certificate', required: false, status: 'not_uploaded' },
                { name: 'BEE Certificate', required: false, status: 'not_uploaded' },
                { name: 'Financial Statements (last 2 years)', required: false, status: 'not_uploaded' },
              ].map((doc) => (
                <div key={doc.name} className="flex items-center justify-between p-3 rounded-lg border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                      doc.status === 'approved' ? 'bg-emerald-100 text-emerald-600' :
                      doc.status === 'pending' ? 'bg-amber-100 text-amber-600' :
                      'bg-slate-100 text-slate-400'
                    }`}>
                      {doc.status === 'approved' ? (
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : doc.status === 'pending' ? (
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ) : (
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{doc.name}</p>
                      {doc.required && <p className="text-xs text-slate-500">Required</p>}
                    </div>
                  </div>
                  <Badge variant={doc.status === 'approved' ? 'success' : doc.status === 'pending' ? 'warning' : 'default'} className="capitalize">
                    {doc.status.replace('_', ' ')}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
