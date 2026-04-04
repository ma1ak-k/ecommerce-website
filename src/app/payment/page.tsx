'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '_/context/CartContext';

export default function PaymentPage() {
  const router = useRouter();
  const { pendingOrder, createOrder, clearCart, setPendingOrder } = useCart();
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [cardName, setCardName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!pendingOrder) {
      router.replace('/checkout');
    }
  }, [pendingOrder, router]);

  if (!pendingOrder) {
    return null;
  }

  const handlePay = async () => {
    if (!cardNumber.trim() || !expiry.trim() || !cvc.trim() || !cardName.trim()) {
      setError('Please complete your card details to proceed.');
      return;
    }

    const cardDigits = cardNumber.replace(/\D/g, '');
    if (cardDigits.length < 12) {
      setError('Enter a valid card number.');
      return;
    }

    if (!/^[0-9]{2}\/([0-9]{2}|[0-9]{4})$/.test(expiry)) {
      setError('Enter expiry in MM/YY format.');
      return;
    }

    if (cvc.replace(/\D/g, '').length < 3) {
      setError('Enter a valid CVC.');
      return;
    }

    setError('');
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 800));

    createOrder(pendingOrder);
    clearCart();
    setPendingOrder(null);
    router.push('/orders');
  };

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-6">
            <h1 className="text-3xl font-bold">Complete Payment</h1>
            <p className="text-slate-500">Pay securely with your card to finish the order.</p>
          </div>

          <div className="rounded-3xl bg-emerald-50 p-6 mb-6">
            <h2 className="text-xl font-semibold mb-3">Contact information</h2>
            <p className="text-slate-700">{pendingOrder.address.phone}</p>
            <p className="text-slate-500 mt-1">{pendingOrder.address.city} · {pendingOrder.address.street}</p>
          </div>

          <div className="grid gap-4">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Cardholder name</span>
              <input
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-500"
                placeholder="Full name on card"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-700">Card number</span>
              <input
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-500"
                placeholder="1234 1234 1234 1234"
              />
            </label>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Expiry date</span>
                <input
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-500"
                  placeholder="MM/YY"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">CVC</span>
                <input
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-500"
                  placeholder="123"
                />
              </label>
            </div>

            {error ? <p className="text-sm text-red-600">{error}</p> : null}

            <button
              type="button"
              onClick={handlePay}
              disabled={loading}
              className="w-full rounded-3xl bg-emerald-600 px-6 py-3 text-white text-lg font-semibold hover:bg-emerald-700 disabled:opacity-70"
            >
              {loading ? 'Processing...' : 'Pay Now'}
            </button>
          </div>
        </div>

        <aside className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold mb-4">Order summary</h2>
          <div className="space-y-3 text-slate-600 mb-4">
            <div className="flex justify-between">
              <span>Items</span>
              <span>{pendingOrder.items.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{pendingOrder.subtotal.toFixed(2)} EGP</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{pendingOrder.shipping.toFixed(2)} EGP</span>
            </div>
            <div className="flex justify-between text-lg font-semibold text-slate-900">
              <span>Total</span>
              <span>{pendingOrder.total.toFixed(2)} EGP</span>
            </div>
          </div>
          <Link href="/orders" className="text-sm text-emerald-600 hover:underline">View order history</Link>
        </aside>
      </div>
    </section>
  );
}
