"use client";
import React from 'react'
import Image from 'next/image';
import { ProductCardProps } from './productCard.types';
import { FaStar, FaHeart, FaRegHeart } from 'react-icons/fa';
import AddToCartButton from '../AddToCartButton/AddToCartButton';
import { useCart } from '_/context/CartContext';

export default function ProductCard({ product }: ProductCardProps) {
    const { addToWishlist, removeFromWishlist, isInWishlist } = useCart();
    const inWishlist = isInWishlist(product._id);

    return (
        <div key={product._id} className="relative border rounded-lg p-4">
            <button
                onClick={() => inWishlist ? removeFromWishlist(product._id) : addToWishlist(product)}
                className="absolute right-3 top-3 z-20 rounded-full bg-white/90 p-2 text-red-500 shadow hover:bg-white"
                aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            >
                {inWishlist ? <FaHeart /> : <FaRegHeart />}
            </button>
            <div className="relative w-full h-48 mb-4">
                <Image
                    src={product.imageCover}
                    alt={product.title}
                    fill
                    className="object-cover"
                    unoptimized
                />
            </div>
            <div className='text-gray-500 '>{product.category.name}</div>
            <h2 className="text-lg font-semibold">{product.title.split(" ", 2).join(" ")}</h2>
            <div className='flex gap-1 items-center'>
                <FaStar size={20} className='inline-block text-yellow-500' />
                <p>{product.ratingsAvg} <span>{`(${product.ratingsQuantity})`}</span></p>
            </div>

            <div className='flex justify-between items-center mt-4'>
                <h5 className='font-bold'> {product.priceAfterDiscount ? <>
                    <span className='text-red-500 line-through me-2'>LE{product.price}</span>
                    <span>LE{product.priceAfterDiscount}</span>
                </> : <span>LE{product.price}</span>}</h5>

                {/* BUTTON => ADD TO CART */}
                <AddToCartButton product={product} />
            </div>

        </div>
    )
}
