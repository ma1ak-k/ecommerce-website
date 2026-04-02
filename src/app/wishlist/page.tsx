"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '_/context/CartContext';
import { ProductType } from '_/api/types';

export default function WishlistPage() {
    const { wishlist, removeFromWishlist, addToCart } = useCart();

    if (!wishlist.length) {
        return (
            <section className="container mx-auto px-4 py-10 text-center">
                <h1 className="text-4xl font-bold mb-4">Your wishlist is empty</h1>
                <p className="text-slate-500 mb-8">Browse products and save your favorites here. Add something to your wishlist from product cards.</p>
                <div className="flex justify-center gap-3">
                    <Link href="/shop" className="rounded-xl bg-emerald-600 text-white px-8 py-3 font-semibold">Browse Products →</Link>
                </div>
            </section>
        );
    }

    const handleAddToCart = (product: ProductType) => {
        addToCart(product);
        removeFromWishlist(product._id);
    };

    return (
        <section className="container mx-auto px-4 py-10">
            <h1 className="text-4xl font-bold mb-6">My Wishlist</h1>
            <div className="grid gap-4">
                {wishlist.map((product) => (
                    <div key={product._id} className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-xl border p-4 items-center">
                        <div className="flex items-center gap-4 md:col-span-2">
                            <div className="relative w-20 h-20 rounded-lg overflow-hidden">
                                <Image src={product.imageCover} alt={product.title} fill className="object-cover" unoptimized />
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold">{product.title}</h2>
                                <p className="text-sm text-slate-500">{product.category.name}</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-end gap-3">
                            <span className="text-lg font-bold">LE{product.price}</span>
                            <button
                                onClick={() => handleAddToCart(product)}
                                className="rounded-lg bg-emerald-600 text-white px-4 py-2 hover:bg-emerald-700"
                            >
                                Add to Cart
                            </button>
                            <button
                                onClick={() => removeFromWishlist(product._id)}
                                className="rounded-lg border border-slate-300 px-4 py-2 text-slate-600 hover:bg-slate-100"
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

