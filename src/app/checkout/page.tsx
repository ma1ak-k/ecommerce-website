'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useCart } from '_/context/CartContext';

export default function CheckoutPage() {
    const router = useRouter();
    const { data: session, status } = useSession();
    const { items, clearCart, setPendingOrder, createOrder, savedAddresses } = useCart();
    const [city, setCity] = useState('');
    const [street, setStreet] = useState('');
    const [phone, setPhone] = useState('');
    const [paymentMethod, setPaymentMethod] = useState<'cod' | 'online'>('cod');
    const [error, setError] = useState('');
    const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login?from=/checkout');
        }
    }, [status, router]);

    useEffect(() => {
        if (!selectedAddressId) return;
        const address = savedAddresses.find((item) => item.id === selectedAddressId);
        if (address) {
            setCity(address.city);
            setStreet(address.street);
            setPhone(address.phone);
            setError('');
        }
    }, [selectedAddressId, savedAddresses]);

    if (status === 'loading') {
        return <div className="container mx-auto px-4 py-12 text-center">Loading...</div>;
    }

    if (status === 'unauthenticated') {
        return null;
    }

    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal > 0 ? 50 : 0;
    const total = subtotal + shipping;

    function validateAddress() {
        if (!city.trim() || !street.trim() || !phone.trim()) {
            setError('Please enter your city, street address, and phone number.');
            return false;
        }

        const phoneDigits = phone.replace(/\D/g, '');
        if (phoneDigits.length < 7) {
            setError('Please enter a valid phone number.');
            return false;
        }

        setError('');
        return true;
    }

    function handleSubmit() {
        if (!validateAddress()) return;

        const orderDraft = {
            items,
            address: { city: city.trim(), street: street.trim(), phone: phone.trim() },
            paymentMethod,
            shipping,
            subtotal,
            total,
        };

        if (paymentMethod === 'online') {
            setPendingOrder(orderDraft);
            router.push('/payment');
            return;
        }

        createOrder(orderDraft);
        clearCart();
        setPendingOrder(null);
        router.push('/orders');
    }

    if (items.length === 0) {
        return (
            <section className="container mx-auto px-4 py-12">
                <h1 className="text-3xl font-bold mb-4">Checkout</h1>
                <div className="text-center py-20">
                    <p className="text-xl">Your cart is empty.</p>
                    <Link href="/shop" className="mt-4 inline-block rounded-xl bg-emerald-600 text-white px-6 py-3">Go shopping</Link>
                </div>
            </section>
        );
    }

    return (
        <section className="container mx-auto px-4 py-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
                <div className="lg:w-2/3 space-y-6">
                    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                        <div className="flex items-center gap-3 mb-5">
                            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">🏠</span>
                            <div>
                                <h2 className="text-2xl font-semibold">Shipping Address</h2>
                                <p className="text-slate-500 text-sm">Your address must be complete to place an order.</p>
                            </div>
                        </div>

                        {savedAddresses.length > 0 ? (
                            <div className="mb-6 rounded-3xl border border-slate-200 bg-slate-50 p-4">
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <p className="text-base font-semibold">Saved Addresses</p>
                                        <p className="text-sm text-slate-500">Choose one or use a different address.</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSelectedAddressId(null);
                                            setCity('');
                                            setStreet('');
                                            setPhone('');
                                        }}
                                        className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 hover:bg-slate-100"
                                    >
                                        Use a different address
                                    </button>
                                </div>

                                <div className="mt-4 grid gap-3">
                                    {savedAddresses.map((saved) => (
                                        <button
                                            key={saved.id}
                                            type="button"
                                            onClick={() => setSelectedAddressId(saved.id)}
                                            className={`block w-full rounded-3xl border px-4 py-4 text-left transition ${selectedAddressId === saved.id ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 bg-white hover:bg-slate-50'}`}>
                                            <div className="flex items-center justify-between gap-4">
                                                <div>
                                                    <p className="font-semibold text-slate-900">{saved.street}</p>
                                                    <p className="text-sm text-slate-500">{saved.city}</p>
                                                    <p className="text-sm text-slate-500">{saved.phone}</p>
                                                </div>
                                                {selectedAddressId === saved.id ? (
                                                    <span className="text-emerald-600 font-semibold">Selected</span>
                                                ) : null}
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : null}

                        <div className="grid gap-4">
                            <label className="block">
                                <span className="text-sm font-medium text-slate-700">City *</span>
                                <input
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-500"
                                    placeholder="e.g. Cairo, Alexandria, Giza"
                                />
                            </label>

                            <label className="block">
                                <span className="text-sm font-medium text-slate-700">Street address *</span>
                                <input
                                    value={street}
                                    onChange={(e) => setStreet(e.target.value)}
                                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-500"
                                    placeholder="Street name, building number, floor, apartment..."
                                />
                            </label>

                            <label className="block">
                                <span className="text-sm font-medium text-slate-700">Phone number *</span>
                                <input
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-emerald-500"
                                    placeholder="e.g. 010xxxxxxxx"
                                />
                            </label>

                            {error ? <p className="text-sm text-red-600">{error}</p> : null}
                        </div>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-5">
                            <div>
                                <h2 className="text-2xl font-semibold">Payment Method</h2>
                                <p className="text-slate-500 text-sm">Choose how you'd like to pay for this order.</p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <button
                                type="button"
                                onClick={() => setPaymentMethod('cod')}
                                className={`w-full rounded-3xl border px-5 py-4 text-left transition ${paymentMethod === 'cod' ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 bg-white'}`}>
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <p className="font-semibold">Cash on Delivery</p>
                                        <p className="text-sm text-slate-500">Pay when your order arrives at your door.</p>
                                    </div>
                                    {paymentMethod === 'cod' ? <span className="text-emerald-600 font-semibold">Selected</span> : null}
                                </div>
                            </button>

                            <button
                                type="button"
                                onClick={() => setPaymentMethod('online')}
                                className={`w-full rounded-3xl border px-5 py-4 text-left transition ${paymentMethod === 'online' ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 bg-white'}`}>
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <p className="font-semibold">Pay Online</p>
                                        <p className="text-sm text-slate-500">Pay securely with your card on the next screen.</p>
                                    </div>
                                    {paymentMethod === 'online' ? <span className="text-emerald-600 font-semibold">Selected</span> : null}
                                </div>
                            </button>
                        </div>
                    </div>
                </div>

                <div className="lg:w-1/3">
                    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-4">
                        <h2 className="text-2xl font-semibold">Order Summary</h2>
                        <div className="space-y-3 text-slate-600">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>{subtotal.toFixed(2)} EGP</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>{shipping.toFixed(2)} EGP</span>
                            </div>
                            <div className="flex justify-between text-lg font-semibold text-slate-900">
                                <span>Total</span>
                                <span>{total.toFixed(2)} EGP</span>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handleSubmit}
                            className="w-full rounded-3xl bg-emerald-600 px-6 py-3 text-white text-lg font-semibold hover:bg-emerald-700"
                        >
                            {paymentMethod === 'online' ? 'Proceed to Payment' : 'Place Order'}
                        </button>

                        <p className="text-xs text-slate-500">Orders require a complete address and phone number before checkout.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
