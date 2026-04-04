'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { ProductType } from '_/api/types';

type CartItem = ProductType & { quantity: number };

type Address = {
    id: string;
    city: string;
    street: string;
    phone: string;
};

type AddressInput = Omit<Address, 'id'>;

type PaymentMethod = 'cod' | 'online';

type OrderDraft = {
    items: CartItem[];
    address: AddressInput;
    paymentMethod: PaymentMethod;
    shipping: number;
    subtotal: number;
    total: number;
};

type Order = OrderDraft & {
    id: string;
    status: 'Processing' | 'Paid';
    createdAt: string;
};

type CartContextType = {
    items: CartItem[];
    wishlist: ProductType[];
    orders: Order[];
    pendingOrder: OrderDraft | null;
    savedAddresses: Address[];
    addToCart: (product: ProductType) => void;
    removeFromCart: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
    totalCount: number;
    addToWishlist: (product: ProductType) => void;
    removeFromWishlist: (id: string) => void;
    isInWishlist: (id: string) => boolean;
    setPendingOrder: (order: OrderDraft | null) => void;
    createOrder: (order: OrderDraft) => Order;
    addAddress: (address: AddressInput) => void;
    removeAddress: (id: string) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

function getSavedAddresses() {
    if (typeof window === 'undefined') return [];
    try {
        const saved = window.localStorage.getItem('freshcart_addresses');
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
}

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

    const [orders, setOrders] = useState<Order[]>(() => {
        if (typeof window === 'undefined') return [];
        try {
            const saved = window.localStorage.getItem('freshcart_orders');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    const [pendingOrder, setPendingOrder] = useState<OrderDraft | null>(() => {
        if (typeof window === 'undefined') return null;
        try {
            const saved = window.localStorage.getItem('freshcart_pending_order');
            return saved ? JSON.parse(saved) : null;
        } catch {
            return null;
        }
    });

    const [savedAddresses, setSavedAddresses] = useState<Address[]>(() => getSavedAddresses());
    const [hasSyncedWithServer, setHasSyncedWithServer] = useState(false);

    useEffect(() => {
        window.localStorage.setItem('freshcart_cart', JSON.stringify(items));
    }, [items]);

    useEffect(() => {
        window.localStorage.setItem('freshcart_wishlist', JSON.stringify(wishlist));
    }, [wishlist]);

    useEffect(() => {
        window.localStorage.setItem('freshcart_orders', JSON.stringify(orders));
    }, [orders]);

    useEffect(() => {
        if (typeof window === 'undefined') return;
        if (pendingOrder === null) {
            window.localStorage.removeItem('freshcart_pending_order');
            return;
        }
        window.localStorage.setItem('freshcart_pending_order', JSON.stringify(pendingOrder));
    }, [pendingOrder]);

    useEffect(() => {
        window.localStorage.setItem('freshcart_addresses', JSON.stringify(savedAddresses));
    }, [savedAddresses]);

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

    const createOrder = (orderDraft: OrderDraft) => {
        const order: Order = {
            ...orderDraft,
            id: `order_${Date.now()}`,
            status: 'Processing',
            createdAt: new Date().toISOString(),
        };
        setOrders((prev) => [order, ...prev]);
        return order;
    };

    const addAddress = (address: AddressInput) => {
        setSavedAddresses((prev) => [
            ...prev,
            { ...address, id: `addr_${Date.now()}` },
        ]);
    };

    const removeAddress = (id: string) => {
        setSavedAddresses((prev) => prev.filter((address) => address.id !== id));
    };

    return (
        <CartContext.Provider
            value={{
                items,
                wishlist,
                orders,
                pendingOrder,
                savedAddresses,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                totalCount,
                addToWishlist,
                removeFromWishlist,
                isInWishlist,
                setPendingOrder,
                createOrder,
                addAddress,
                removeAddress,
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
