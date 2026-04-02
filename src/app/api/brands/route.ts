import { NextResponse } from 'next/server';
import { getAllBrands } from '_/api/services/route.services';

export async function GET() {
    const brands = await getAllBrands();
    return NextResponse.json({ brands: brands ?? [] });
}
