import { getAllProducts } from '_/api/services/route.services';
import ProductCard from '../_components/ProductCard/ProductCard';
import Link from 'next/link';

export default async function ShopPage() {
    const products = await getAllProducts();

    return (
        <section className="container mx-auto px-4 py-10">
            <div className="mb-8">
                <p className="text-slate-600">Home / Shop</p>
                <h1 className="text-4xl font-black">All Products</h1>
                <p className="text-sm text-slate-500 mt-1">Explore our complete product collection</p>
            </div>
            <p className="text-sm text-slate-500 mb-4">Showing {products?.length ?? 0} products</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {products?.map((product) => (
                    <Link key={product._id} href={`/products/${product._id}`}>
                        <ProductCard product={product} />
                    </Link>
                ))}
            </div>
        </section>
    );
}
