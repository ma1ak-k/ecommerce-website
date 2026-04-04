'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useCart } from '_/context/CartContext';

type AddressInput = {
  city: string;
  street: string;
  phone: string;
};

export default function AddressesPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const { savedAddresses, addAddress, removeAddress } = useCart();
  const [showModal, setShowModal] = useState(false);
  const [address, setAddress] = useState<AddressInput>({ city: '', street: '', phone: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login?from=/account/addresses');
    }
  }, [status, router]);

  if (status === 'loading' || !session) {
    return <div className="container mx-auto px-4 py-16 text-center">Loading...</div>;
  }

  const openModal = () => {
    setAddress({ city: '', street: '', phone: '' });
    setError('');
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setError('');
  };

  const handleSaveAddress = () => {
    if (!address.city.trim() || !address.street.trim() || !address.phone.trim()) {
      setError('Please fill out every field before saving your address.');
      return;
    }

    const phoneDigits = address.phone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }

    addAddress({
      city: address.city.trim(),
      street: address.street.trim(),
      phone: address.phone.trim(),
    });
    closeModal();
  };

  return (
    <section className="container mx-auto px-4 py-12">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Delivery addresses</h2>
            <p className="mt-2 text-slate-500">Save your shipping addresses here so they are ready to use during checkout.</p>
          </div>
          <button
            type="button"
            onClick={openModal}
            className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Add New Address
          </button>
        </div>

        {savedAddresses.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <p className="text-lg font-semibold text-slate-900">No Addresses Yet</p>
            <p className="mt-2 text-slate-600">Save delivery addresses and reuse them for faster checkout.</p>
            <button
              type="button"
              onClick={openModal}
              className="mt-6 rounded-full bg-emerald-600 px-6 py-3 text-white hover:bg-emerald-700"
            >
              Add Your First Address
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-4">
            {savedAddresses.map((item) => (
              <div key={item.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{item.street}</p>
                    <p className="mt-1 text-slate-500">{item.city}</p>
                    <p className="mt-1 text-slate-500">{item.phone}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeAddress(item.id)}
                    className="self-start rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4 py-6">
          <div className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl font-semibold">Add Delivery Address</h3>
                <p className="mt-1 text-slate-500">This address will be saved for future checkout.</p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-full border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-700 hover:bg-slate-200"
              >
                Close
              </button>
            </div>

            <div className="mt-8 grid gap-6">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">City</span>
                <input
                  value={address.city}
                  onChange={(e) => setAddress((prev) => ({ ...prev, city: e.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-emerald-500"
                  placeholder="e.g. Cairo, Alexandria, Giza"
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">Street Address</span>
                <input
                  value={address.street}
                  onChange={(e) => setAddress((prev) => ({ ...prev, street: e.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-emerald-500"
                  placeholder="Street name, building, floor, apartment..."
                />
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">Phone Number</span>
                <input
                  value={address.phone}
                  onChange={(e) => setAddress((prev) => ({ ...prev, phone: e.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none transition focus:border-emerald-500"
                  placeholder="e.g. 010xxxxxxxx"
                />
              </label>

              {error ? <p className="text-sm text-red-600">{error}</p> : null}

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveAddress}
                  className="rounded-3xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  Save Address
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
