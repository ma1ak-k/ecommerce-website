import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    const protectedRoutes = ['/checkout'];

    if (protectedRoutes.some((path) => pathname.startsWith(path))) {
        const token = req.cookies.get('next-auth.session-token') || req.cookies.get('__Secure-next-auth.session-token');
        if (!token) {
            const loginUrl = new URL('/login', req.url);
            loginUrl.searchParams.set('from', pathname);
            return NextResponse.redirect(loginUrl);
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/checkout', '/cart', '/wishlist'],
};
