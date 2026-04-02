import { NextResponse } from 'next/server';
import { getAllCategories } from '_/api/services/route.services';

export async function GET() {
    const categories = await getAllCategories();
    return NextResponse.json({ categories: categories ?? [] });
}
