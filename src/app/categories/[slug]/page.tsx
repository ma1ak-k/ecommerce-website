import { getAllProducts } from '_/api/services/route.services';
import ProductCard from '../../_components/ProductCard/ProductCard';

export default async function CategorySlugPage({ params }: { params: { slug: string } }) {
    const allProducts = await getAllProducts();
    const slug = params.slug;

    const filteredProducts = allProducts?.filter((prod) => {
        const categoryName = prod.category?.name;
        if (!categoryName || !slug) return false;
        return categoryName.toLowerCase().includes(slug.toLowerCase());
    }) ?? [];

    const titleSlug = slug ? slug.replace('-', ' ') : 'Category';

    return (
        <section className="container mx-auto px-4 py-10">
            <h1 className="text-4xl font-bold mb-3">{titleSlug} Products</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {filteredProducts?.length ? (
                    filteredProducts.map((product) => (
                        <ProductCard key={product._id} product={product} />
                    ))
                ) : (
                    <p className="text-slate-500 col-span-full">No products found for this category.</p>
                )}
            </div>
        </section>
    );
}
