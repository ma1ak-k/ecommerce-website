'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { ProductType } from '_/api/types';

type CartItem = ProductType & { quantity: number };

type CartContextType = {
    items: CartItem[];
    wishlist: ProductType[];
    addToCart: (product: ProductType) => void;
    removeFromCart: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
    totalCount: number;
    addToWishlist: (product: ProductType) => void;
    removeFromWishlist: (id: string) => void;
    isInWishlist: (id: string) => boolean;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const { status } = useSession();
    const [items, setItems] = useState<CartItem[]>(() => {
        if (typeof window === 'undefined') return [];
        try {
            const saved = window.localStorage.getItem('freshcart_cart');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    const [wishlist, setWishlist] = useState<ProductType[]>(() => {
        if (typeof window === 'undefined') return [];
        try {
            const saved = window.localStorage.getItem('freshcart_wishlist');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    const [hasSyncedWithServer, setHasSyncedWithServer] = useState(false);

    useEffect(() => {
        window.localStorage.setItem('freshcart_cart', JSON.stringify(items));
    }, [items]);

    useEffect(() => {
        window.localStorage.setItem('freshcart_wishlist', JSON.stringify(wishlist));
    }, [wishlist]);

    useEffect(() => {
        async function mergeWithServer() {
            try {
                const response = await fetch('/api/auth/sync', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ cart: items, wishlist }),
                });

                if (!response.ok) {
                    setHasSyncedWithServer(true);
                    return;
                }

                const result = await response.json();
                setItems(result.cart ?? items);
                setWishlist(result.wishlist ?? wishlist);
            } catch (error) {
                console.error('Failed to sync cart with server', error);
            } finally {
                setHasSyncedWithServer(true);
            }
        }

        if (status === 'authenticated' && !hasSyncedWithServer) {
            mergeWithServer();
        }
    }, [status, hasSyncedWithServer]);

    useEffect(() => {
        if (status !== 'authenticated' || !hasSyncedWithServer) return;

        async function persistToServer() {
            try {
                await fetch('/api/auth/sync', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ cart: items, wishlist, flush: true }),
                });
            } catch (error) {
                console.error('Failed to persist cart to server', error);
            }
        }

        persistToServer();
    }, [items, wishlist, status, hasSyncedWithServer]);

    const addToCart = (product: ProductType) => {
        setItems((prev) => {
            const existing = prev.find((item) => item._id === product._id);
            if (existing) {
                return prev.map((item) => item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item);
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (id: string) => {
        setItems((prev) => prev.filter((item) => item._id !== id));
    };

    const updateQuantity = (id: string, quantity: number) => {
        setItems((prev) => prev.map((item) => item._id === id ? { ...item, quantity } : item));
    };

    const clearCart = () => setItems([]);

    const addToWishlist = (product: ProductType) => {
        setWishlist((prev) => {
            const exists = prev.some((item) => item._id === product._id);
            if (exists) return prev;
            return [...prev, product];
        });
    };

    const removeFromWishlist = (id: string) => {
        setWishlist((prev) => prev.filter((item) => item._id !== id));
    };

    const isInWishlist = (id: string) => wishlist.some((item) => item._id === id);

    const totalCount = items.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                items,
                wishlist,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                totalCount,
                addToWishlist,
                removeFromWishlist,
                isInWishlist,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used within CartProvider');
    return ctx;
}
