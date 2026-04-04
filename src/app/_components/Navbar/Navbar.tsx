"use client"

import { FaShoppingCart } from "react-icons/fa"
import { CiHeart, CiUser } from "react-icons/ci"
import * as React from "react"
import { useEffect, useState } from "react"
import Link from "next/link"
import { signOut, useSession } from 'next-auth/react';
import { useCart } from '_/context/CartContext';

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "_/components/ui/navigation-menu"

const components: { title: string; href: string; description: string }[] = [
  {
    title: "Alert Dialog",
    href: "/docs/primitives/alert-dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
  },
  {
    title: "Hover Card",
    href: "/docs/primitives/hover-card",
    description:
      "For sighted users to preview content available behind a link.",
  },
  {
    title: "Progress",
    href: "/docs/primitives/progress",
    description:
      "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
  },
  {
    title: "Scroll-area",
    href: "/docs/primitives/scroll-area",
    description: "Visually or semantically separates content.",
  },
  {
    title: "Tabs",
    href: "/docs/primitives/tabs",
    description:
      "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
  },
  {
    title: "Tooltip",
    href: "/docs/primitives/tooltip",
    description:
      "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
  },
]

export default function NavigationMenuDemo() {
  const [hasMounted, setHasMounted] = useState(false);
  const { status } = useSession();
  const { totalCount, wishlist } = useCart();
  const wishlistCount = wishlist?.length ?? 0;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHasMounted(true);
  }, []);

  return (
    <NavigationMenu viewport={false} className="bg-white w-full max-w-none justify-between px-20 sticky top-0 z-50 border-b shadow-sm">

      {/* icon/logo */}
      <h3 className="text-lg font-bold">Fresh Cart</h3>

      <NavigationMenuList>

        <NavigationMenuItem className="flex md:hidden">
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
              {components.map((component) => (
                <ListItem
                  key={component.title}
                  title={component.title}
                  href={component.href}
                >
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuList className="hidden md:flex">

          <NavigationMenuItem>
            <NavigationMenuLink asChild className="hover:bg-transparent">
              <Link href="/">Home</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuLink asChild className="hover:bg-transparent">
              <Link href="/shop">Shop</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuTrigger>Categories</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="p-2 bg-white rounded-lg shadow-lg">
                <li><Link href="/categories" className="block p-2 rounded hover:bg-slate-100">All Categories</Link></li>
                <li><Link href="/categories/electronics" className="block p-2 rounded hover:bg-slate-100">Electronics</Link></li>
                <li><Link href="/categories/womens-fashion" className="block p-2 rounded hover:bg-slate-100">Women&apos;s Fashion</Link></li>
                <li><Link href="/categories/mens-fashion" className="block p-2 rounded hover:bg-slate-100">Men&apos;s Fashion</Link></li>
                <li><Link href="/categories/beauty-health" className="block p-2 rounded hover:bg-slate-100">Beauty & Health</Link></li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuLink asChild className="hover:bg-transparent">
              <Link href="/brands">Brands</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>

        </NavigationMenuList>

        <NavigationMenuList className="hidden md:flex">

          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link href="/wishlist" className="relative cursor-pointer hover:text-red-500">
                <CiHeart size={20} />
                {hasMounted && wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-pink-500 text-white text-[11px] px-1">
                    {wishlistCount}
                  </span>
                )}
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link href="/cart" className="relative cursor-pointer hover:text-green-500">
                <FaShoppingCart size={20} />
                {hasMounted && totalCount > 0 && (
                  <span className="absolute -top-2 -right-2 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 text-white text-xs">{totalCount}</span>
                )}
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>

          {status === 'authenticated' ? (
            <>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/account" className="rounded-full border border-slate-200 p-3 text-emerald-600 hover:bg-emerald-50">
                    <CiUser size={20} />
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <button onClick={() => signOut({ callbackUrl: '/' })} className="rounded-lg px-3 py-1 border border-green-500 text-green-600 hover:bg-green-50">Sign out</button>
              </NavigationMenuItem>
            </>
          ) : (
            <NavigationMenuItem>
              <NavigationMenuLink asChild className="hover:bg-transparent">
                <Link href="/login">Sign in</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          )}

        </NavigationMenuList>

      </NavigationMenuList>

    </NavigationMenu>
  )
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href}>
          <div className="flex flex-col gap-1 text-sm">
            <div className="leading-none font-medium">{title}</div>
            <div className="line-clamp-2 text-muted-foreground">{children}</div>
          </div>
        </Link>
      </NavigationMenuLink>
    </li>
  )
}
