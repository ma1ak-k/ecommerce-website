'use client';

import Link from 'next/link';
import { useCart } from '_/context/CartContext';

export default function OrdersPage() {
  const { orders } = useCart();

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
        <div>
          <p className="text-sm text-slate-500">Home / My Orders</p>
          <h1 className="text-3xl font-bold">My Orders</h1>
          <p className="text-slate-500">Track and manage your recent purchases.</p>
        </div>
        <Link href="/shop" className="rounded-full border border-emerald-500 px-5 py-3 text-emerald-600 hover:bg-emerald-50">Continue Shopping</Link>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
          <p className="text-xl font-semibold">You have no orders yet.</p>
          <p className="mt-3 text-slate-500">Complete a purchase to see it here.</p>
          <Link href="/shop" className="mt-6 inline-block rounded-2xl bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700">Start shopping</Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">{order.status}</div>
                  <h2 className="mt-4 text-xl font-semibold">Order #{order.id.replace('order_', '')}</h2>
                  <p className="text-sm text-slate-500">{new Date(order.createdAt).toLocaleString()}</p>
                </div>
                <div className="space-y-2 text-right">
                  <p className="text-sm text-slate-500">Items: {order.items.length}</p>
                  <p className="text-lg font-semibold">Total: {order.total.toFixed(2)} EGP</p>
                  <Link href={`/orders/${order.id}`} className="inline-flex rounded-full border border-emerald-500 px-4 py-2 text-emerald-600 hover:bg-emerald-50">Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
