"use client";

import Image from 'next/image';
import Link from 'next/link';
import { FaTrashAlt } from 'react-icons/fa';
import { useCart } from '_/context/CartContext';
import { useSession } from 'next-auth/react';

export default function CartPage() {
    const { items, totalCount, updateQuantity, removeFromCart, clearCart } = useCart();
    const { status } = useSession();

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal > 0 ? 20 : 0;
    const total = subtotal + shipping;

    if (!items.length) {
        return (
            <section className="container mx-auto px-4 py-10 text-center">
                <h1 className="text-4xl font-bold mb-4">Your cart is empty</h1>
                <p className="text-slate-500 mb-8">Looks like you have not added anything to your cart yet. Start exploring our products!</p>
                <Link href="/shop" className="rounded-xl bg-emerald-600 text-white px-8 py-3 font-semibold">Start Shopping →</Link>
            </section>
        );
    }

    return (
        <section className="container mx-auto px-4 py-10">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-5xl font-black text-emerald-600">Shopping Cart</h1>
                    <p className="text-slate-500">You have <span className="font-bold text-emerald-600">{totalCount}</span> item{totalCount === 1 ? '' : 's'} in your cart</p>
                </div>
                <div className="flex items-center gap-3">
                    <Link href="/shop" className="text-emerald-600 hover:underline">← Continue Shopping</Link>
                    <button onClick={clearCart} className="rounded-lg border border-slate-300 px-4 py-2 text-slate-600 hover:bg-slate-100">Clear all items</button>
                </div>
            </div>

            <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 xl:col-span-8">
                    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm divide-y divide-slate-200 overflow-hidden">
                        {items.map((item) => (
                            <div key={item._id} className="flex flex-col sm:flex-row items-center justify-between px-6 py-5 gap-4">
                                <div className="flex items-center gap-4 w-full sm:w-auto">
                                    <div className="w-22 h-22 relative overflow-hidden rounded-lg border border-slate-200">
                                        <Image src={item.imageCover} alt={item.title} fill className="object-cover" unoptimized />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-semibold">{item.title}</h2>
                                        <p className="text-sm text-slate-500">{item.category.name}</p>
                                    </div>
                                </div>

                                <p className="font-bold text-emerald-600">LE{item.price.toFixed(2)}</p>

                                <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden text-sm">
                                    <button
                                        onClick={() => updateQuantity(item._id, Math.max(1, item.quantity - 1))}
                                        className="px-3 py-1 bg-slate-100 hover:bg-slate-200"
                                    >-</button>
                                    <span className="px-4 py-1">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                        className="px-3 py-1 bg-slate-100 hover:bg-slate-200"
                                    >+</button>
                                </div>

                                <p className="font-bold">LE{(item.price * item.quantity).toFixed(2)}</p>

                                <button
                                    onClick={() => removeFromCart(item._id)}
                                    className="rounded-lg border border-red-200 px-3 py-2 text-red-500 hover:bg-red-50"
                                    aria-label={`Remove ${item.title}`}
                                >
                                    <FaTrashAlt />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <aside className="col-span-12 xl:col-span-4">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                        <h3 className="text-2xl font-bold mb-4">Order Summary</h3>
                        <div className="space-y-3 text-slate-600 mb-6">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>LE{subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>{shipping === 0 ? 'Free' : `LE${shipping.toFixed(2)}`}</span>
                            </div>
                            <div className="flex justify-between font-semibold text-gray-900">
                                <span>Estimated Total</span>
                                <span>LE{total.toFixed(2)}</span>
                            </div>
                        </div>

                        {status === 'authenticated' ? (
                            <Link href="/checkout" className="block rounded-xl bg-emerald-600 text-white py-3 text-center font-semibold hover:bg-emerald-700">
                                Proceed to Checkout
                            </Link>
                        ) : (
                            <Link href="/login" className="block rounded-xl bg-emerald-600 text-white py-3 text-center font-semibold hover:bg-emerald-700">
                                Login to Checkout
                            </Link>
                        )}

                        <p className="text-xs text-slate-500 mt-3">Your cart items will be saved. Track your orders and access member deals.</p>
                    </div>
                </aside>
            </div>
        </section>
    );
}

