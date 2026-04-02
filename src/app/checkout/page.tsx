'use client';

import { useCart } from '_/context/CartContext';
import Link from 'next/link';

export default function CheckoutPage() {
    const { items, totalCount, clearCart } = useCart();

    const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <section className="container mx-auto px-4 py-12">
            <h1 className="text-3xl font-bold mb-4">Checkout</h1>
            {items.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-xl">Your cart is empty.</p>
                    <Link href="/shop" className="mt-4 inline-block rounded-xl bg-emerald-600 text-white px-6 py-3">Go shopping</Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                        <ul className="space-y-3">
                            {items.map((item) => (
                                <li key={item._id} className="rounded-lg border p-4 flex justify-between">
                                    <div>
                                        <h2 className="font-semibold">{item.title}</h2>
                                        <p>{item.quantity} × {item.price.toFixed(2)} EGP</p>
                                    </div>
                                    <div className="font-bold">{(item.quantity * item.price).toFixed(2)} EGP</div>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="rounded-xl border p-6">
                        <p className="mb-2">Items: {totalCount}</p>
                        <p className="mb-2 text-lg font-semibold">Total: {totalAmount.toFixed(2)} EGP</p>
                        <button
                            onClick={() => {
                                clearCart();
                            }}
                            className="w-full rounded-xl bg-emerald-600 text-white py-3 hover:bg-emerald-700"
                        >
                            Place Order
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}
