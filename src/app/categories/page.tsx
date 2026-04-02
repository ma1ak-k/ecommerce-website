import Image from 'next/image';
import { getAllCategories } from '_/api/services/route.services';
import Link from 'next/link';

export default async function CategoriesPage() {
    const categories = await getAllCategories();

    return (
        <section className="container mx-auto px-4 py-10">
            <div className="mb-8">
                <p className="text-slate-600">Home / Categories</p>
                <h1 className="text-4xl font-black">Shop by Category</h1>
                <p className="text-sm text-slate-500 mt-1">Explore categories from all top quality brands</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                {categories?.map((cat) => (
                    <Link key={cat._id} href={`/categories/${cat.slug}`} className="rounded-xl border p-4 text-center hover:shadow-lg transition">
                        <div className="relative h-24 w-24 mx-auto rounded-full overflow-hidden mb-3">
                            <Image src={cat.image} alt={cat.name} fill className="object-cover" unoptimized />
                        </div>
                        <p className="font-semibold">{cat.name}</p>
                    </Link>
                ))}
            </div>
        </section>
    );
}
