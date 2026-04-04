import { getServerSession } from 'next-auth/next';
import type { Session } from 'next-auth';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { authOptions } from '_/lib/nextauth';

export default async function AccountPage() {
  const session = (await getServerSession(authOptions)) as Session | null;

  if (!session?.user?.email) {
    redirect('/login');
  }

  const user = session.user as { id: string; name?: string | null; email?: string | null; remember?: boolean };

  return (
    <div className="grid gap-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Account overview</h2>
            <p className="text-slate-500">Manage your saved account details, addresses, and security settings.</p>
          </div>
          <Link href="/account/settings" className="rounded-full bg-emerald-600 px-5 py-3 text-white hover:bg-emerald-700">
            Manage settings
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-sm text-slate-500">Full name</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{user.name}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-sm text-slate-500">Email address</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{user.email}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-5">
            <p className="text-sm text-slate-500">Signed in</p>
            <p className="mt-2 text-lg font-semibold text-slate-900">{user.remember ? 'Remember me enabled' : 'Standard session'}</p>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h3 className="text-xl font-semibold mb-4">Quick access</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <Link href="/account/addresses" className="rounded-2xl border border-slate-200 bg-slate-50 p-6 hover:border-emerald-400">
            <h4 className="text-lg font-semibold">My Addresses</h4>
            <p className="text-sm text-slate-500 mt-2">View and manage your saved delivery addresses.</p>
          </Link>
          <Link href="/orders" className="rounded-2xl border border-slate-200 bg-slate-50 p-6 hover:border-emerald-400">
            <h4 className="text-lg font-semibold">My Orders</h4>
            <p className="text-sm text-slate-500 mt-2">Review your order history and track current orders.</p>
          </Link>
          <Link href="/account/settings" className="rounded-2xl border border-slate-200 bg-slate-50 p-6 hover:border-emerald-400">
            <h4 className="text-lg font-semibold">Settings</h4>
            <p className="text-sm text-slate-500 mt-2">Update your profile information and password.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
