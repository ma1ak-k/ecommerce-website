import React from 'react'
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-12">
      <div className="container mx-auto px-6 grid gap-8 md:grid-cols-4">
        <div>
          <h3 className="text-2xl font-bold text-emerald-400 mb-3">FreshCart</h3>
          <p className="text-slate-300 leading-relaxed">FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you the best brands at competitive prices with a seamless shopping experience.</p>
          <div className="mt-4 space-y-2 text-slate-300">
            <p>📞 +1 (800) 123-4567</p>
            <p>✉ support@freshcart.com</p>
            <p>📍 123 Commerce Street, New York, NY 10001</p>
          </div>
        </div>

        <div>
          <h4 className="text-xl font-bold mb-3">Shop</h4>
          <ul className="space-y-2 text-slate-300">
            <li><Link href="/shop">All Products</Link></li>
            <li><Link href="/categories">Categories</Link></li>
            <li><Link href="/brands">Brands</Link></li>
            <li><Link href="/wishlist">Wishlist</Link></li>
            <li><Link href="/cart">Shopping Cart</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-bold mb-3">Account</h4>
          <ul className="space-y-2 text-slate-300">
            <li><Link href="/account">My Account</Link></li>
            <li><Link href="/orders">Order History</Link></li>
            <li><Link href="/wishlist">Wishlist</Link></li>
            <li><Link href="/cart">Shopping Cart</Link></li>
            <li><Link href="/login">Sign In</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-bold mb-3">Support</h4>
          <ul className="space-y-2 text-slate-300">
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/help">Help Center</a></li>
            <li><a href="/shipping">Shipping Info</a></li>
            <li><a href="/returns">Returns & Refunds</a></li>
            <li><a href="/track">Track Order</a></li>
          </ul>
        </div>
      </div>
      <div className="text-center text-slate-400 mt-10 text-sm">&copy; 2026 FreshCart. All rights reserved.</div>
    </footer>
  )
}
