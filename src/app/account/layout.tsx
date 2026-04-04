import { ReactNode } from 'react';
import Link from 'next/link';
import { getServerSession } from 'next-auth/next';
import type { Session } from 'next-auth';
import { authOptions } from '_/lib/nextauth';
import { redirect } from 'next/navigation';

interface AccountLayoutProps {
  children: ReactNode;
}

export default async function AccountLayout({ children }: AccountLayoutProps) {
  const session = (await getServerSession(authOptions)) as Session | null;

  if (!session?.user?.email) {
    redirect('/login');
  }

  return (
    <section className="container mx-auto px-4 py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">My Account</p>
          <h1 className="text-4xl font-bold text-emerald-600">Welcome back, {session.user.name ?? 'FreshCart User'}</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/account" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-slate-700 hover:bg-slate-100">Overview</Link>
          <Link href="/account/addresses" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-slate-700 hover:bg-slate-100">Addresses</Link>
          <Link href="/account/settings" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-slate-700 hover:bg-slate-100">Settings</Link>
        </div>
      </div>

      <div className="grid gap-8">{children}</div>
    </section>
  );
}
