'use client';

import Link from 'next/link';
import { useState } from 'react';
import { APP_NAME } from '@/lib/constants';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white font-bold text-sm">
            MM
          </div>
          <span className="text-lg font-bold text-slate-900">{APP_NAME}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/discover" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            Discover
          </Link>
          <Link href="/listings" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            Listings
          </Link>
          <Link href="/dashboard/valuation" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            Valuation Tool
          </Link>
          <Link href="/dashboard" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
            Dashboard
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/auth/login">
            <Button variant="ghost" size="sm">Sign In</Button>
          </Link>
          <Link href="/auth/register">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          <Link href="/discover" className="block text-sm font-medium text-slate-600" onClick={() => setMobileOpen(false)}>
            Discover
          </Link>
          <Link href="/listings" className="block text-sm font-medium text-slate-600" onClick={() => setMobileOpen(false)}>
            Listings
          </Link>
          <Link href="/dashboard/valuation" className="block text-sm font-medium text-slate-600" onClick={() => setMobileOpen(false)}>
            Valuation Tool
          </Link>
          <Link href="/dashboard" className="block text-sm font-medium text-slate-600" onClick={() => setMobileOpen(false)}>
            Dashboard
          </Link>
          <div className="flex gap-3 pt-2">
            <Link href="/auth/login" className="flex-1" onClick={() => setMobileOpen(false)}>
              <Button variant="outline" className="w-full">Sign In</Button>
            </Link>
            <Link href="/auth/register" className="flex-1" onClick={() => setMobileOpen(false)}>
              <Button className="w-full">Get Started</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
