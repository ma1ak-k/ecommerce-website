import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import type { Session } from 'next-auth';
import { authOptions } from '_/lib/nextauth';
import { findUserByEmail, updateUser } from '_/lib/db';
import type { ProductType } from '_/api/types';

type CartItem = ProductType & { quantity: number };

function mergeCart(serverCart: CartItem[], localCart: CartItem[]) {
  const merged = [...serverCart];

  localCart.forEach((localItem) => {
    const existing = merged.find((item) => item._id === localItem._id);
    if (existing) {
      existing.quantity = Math.max(existing.quantity, localItem.quantity);
    } else {
      merged.push(localItem);
    }
  });

  return merged;
}

function mergeWishlist(serverWishlist: ProductType[], localWishlist: ProductType[]) {
  const existingIds = new Set(serverWishlist.map((item) => item._id));
  const merged = [...serverWishlist];

  localWishlist.forEach((item) => {
    if (!existingIds.has(item._id)) {
      merged.push(item);
    }
  });

  return merged;
}

export async function GET() {
  const session = (await getServerSession(authOptions)) as Session | null;

  if (!session?.user?.email) {
    return NextResponse.json({ cart: [], wishlist: [] });
  }

  const user = findUserByEmail(session.user.email);
  if (!user) {
    return NextResponse.json({ cart: [], wishlist: [] });
  }

  return NextResponse.json({ cart: user.cart, wishlist: user.wishlist });
}

export async function POST(request: Request) {
  const session = (await getServerSession(authOptions)) as Session | null;

  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const user = findUserByEmail(session.user.email);
  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404 });
  }

  const body = await request.json();
  const localCart = (body.cart ?? []) as CartItem[];
  const localWishlist = (body.wishlist ?? []) as ProductType[];
  const flush = body.flush === true;

  const cart = flush ? localCart : mergeCart(user.cart, localCart);
  const wishlist = flush ? localWishlist : mergeWishlist(user.wishlist, localWishlist);

  updateUser(user.id, { cart, wishlist });

  return NextResponse.json({ cart, wishlist });
}
