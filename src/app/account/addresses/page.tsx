import { getServerSession } from 'next-auth/next';
import type { Session } from 'next-auth';
import { redirect } from 'next/navigation';
import { authOptions } from '_/lib/nextauth';

export default async function AddressesPage() {
  const session = (await getServerSession(authOptions)) as Session | null;

  if (!session?.user?.email) {
    redirect('/login');
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-semibold">Delivery addresses</h2>
      <p className="mt-2 text-slate-500">No saved delivery addresses yet. Add your first address to make checkout faster.</p>

      <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
        <p className="text-lg font-semibold text-slate-900">No Addresses Yet</p>
        <p className="mt-2 text-slate-600">Save delivery addresses and reuse them for faster checkout.</p>
        <button className="mt-6 rounded-full bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700">Add Your First Address</button>
      </div>
    </section>
  );
}
