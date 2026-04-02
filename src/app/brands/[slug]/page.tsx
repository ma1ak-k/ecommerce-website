import { getAllProducts } from '_/api/services/route.services';
import ProductCard from '../../_components/ProductCard/ProductCard';

export default async function BrandSlugPage({ params }: { params: { slug: string } }) {
    const allProducts = await getAllProducts();
    const slug = params.slug;

    const filteredProducts = allProducts?.filter((prod) =>
        prod.brand?.slug?.toLowerCase().includes(slug.toLowerCase()) ||
        prod.brand?.name?.toLowerCase().includes(slug.toLowerCase()),
    );

    return (
        <section className="container mx-auto px-4 py-10">
            <h1 className="text-4xl font-bold mb-3">{slug.replace('-', ' ')} Products</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {filteredProducts?.length ? (
                    filteredProducts.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))
                ) : (
                    <p className="text-slate-500 col-span-full">No products found for this brand.</p>
                )}
            </div>
        </section>
    );
}
