'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useCart } from '_/context/CartContext';

export default function OrderDetailPage() {
  const params = useParams();
  const { orders } = useCart();
  const orderId = params?.id as string;
  const order = orders.find((item) => item.id === orderId);

  if (!order) {
    return (
      <section className="container mx-auto px-4 py-12 text-center">
        <p className="text-xl font-semibold">Order not found</p>
        <p className="mt-3 text-slate-500">Please return to your orders list.</p>
        <Link href="/orders" className="mt-6 inline-block rounded-2xl bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700">Back to orders</Link>
      </section>
    );
  }

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
        <div>
          <p className="text-sm text-slate-500">Home / My Orders / Details</p>
          <h1 className="text-3xl font-bold">Order #{order.id.replace('order_', '')}</h1>
          <p className="text-slate-500">{new Date(order.createdAt).toLocaleString()}</p>
        </div>
        <Link href="/orders" className="rounded-full border border-emerald-500 px-5 py-3 text-emerald-600 hover:bg-emerald-50">Back to orders</Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Order Items</h2>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div key={item._id} className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4">
                  <img src={item.imageCover} alt={item.title} className="h-20 w-20 rounded-xl object-cover" />
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-sm text-slate-500">{item.quantity} × {item.price.toFixed(2)} EGP</p>
                  </div>
                  <div className="ml-auto font-semibold">{(item.quantity * item.price).toFixed(2)} EGP</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Delivery Address</h2>
            <p className="text-sm text-slate-500">{order.address.city}</p>
            <p className="mt-2 text-slate-700">{order.address.street}</p>
            <p className="mt-2 text-slate-700">{order.address.phone}</p>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold">Order summary</h2>
                <p className="text-sm text-slate-500">Status: {order.status}</p>
              </div>
              <div className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">{order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card'}</div>
            </div>
            <div className="space-y-3 text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{order.subtotal.toFixed(2)} EGP</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{order.shipping.toFixed(2)} EGP</span>
              </div>
              <div className="flex justify-between text-lg font-semibold text-slate-900">
                <span>Total</span>
                <span>{order.total.toFixed(2)} EGP</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
