import Image from 'next/image';
import { getAllBrands } from '_/api/services/route.services';
import Link from 'next/link';

export default async function BrandsPage() {
    const brands = await getAllBrands();

    return (
        <section className="container mx-auto px-4 py-10">
            <div className="mb-8">
                <p className="text-slate-600">Home / Brands</p>
                <h1 className="text-4xl font-black">Top Brands</h1>
                <p className="text-sm text-slate-500 mt-1">Shop from your favorite brands</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                {brands?.map((brand) => (
                    <Link key={brand._id} href={`/brands/${brand.slug}`} className="rounded-xl border p-4 text-center hover:shadow-lg transition">
                        <div className="relative h-28 w-full mb-3">
                            <Image src={brand.image} alt={brand.name} fill className="object-contain" unoptimized />
                        </div>
                        <p className="font-semibold mt-2">{brand.name}</p>
                    </Link>
                ))}
            </div>
        </section>
    );
}
