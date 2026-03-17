'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-slate-800/95 backdrop-blur border-b border-slate-700 p-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-brand-blue p-2 rounded-lg">
            <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">
            7840 FRC Scouting - <span className="text-brand-blue">Halic Regional</span>
          </h1>
        </div>
        <div className="flex gap-4">
          <Link
            href="/"
            className={`transition-colors ${pathname === '/' ? 'text-brand-blue border-b-2 border-brand-blue' : 'text-slate-400 hover:text-white'}`}
          >
            Ana Sayfa
          </Link>
          <Link
            href="/matches"
            className={`transition-colors ${pathname === '/matches' ? 'text-brand-blue border-b-2 border-brand-blue' : 'text-slate-400 hover:text-white'}`}
          >
            Maclar
          </Link>
        </div>
      </div>
    </header>
  );
}
