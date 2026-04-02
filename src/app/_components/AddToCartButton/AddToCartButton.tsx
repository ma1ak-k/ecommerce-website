"use client"

import { Button } from '_/components/ui/button'
import React from 'react'
import { useCart } from '_/context/CartContext'
import { ProductType } from '_/api/types'

interface AddToCartButtonProps {
    product: ProductType
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
    const { addToCart } = useCart();

    function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
        e.preventDefault();
        addToCart(product);
    }

    return (
        <Button onClick={handleClick}>+</Button>
    )
}
