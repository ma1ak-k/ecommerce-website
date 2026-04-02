import { BrandType, CategoryType, ProductType } from "../types";

export async function getAllProducts(): Promise<ProductType[] | undefined> {
    try {
        // fetch all products from the database
        const response = await fetch("https://ecommerce.routemisr.com/api/v1/products?limit=8", { cache: "force-cache" });
        const products = await response.json();
        return products.data;
    } catch (error) {
        console.error("Error fetching products:", error);
    }
}

export async function getSpecificProduct(id: string): Promise<ProductType | undefined> {
    try {
        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
        const product = await response.json();
        return product.data;
    } catch (error) {
        console.error("Error fetching products:", error);
    }
}

export async function getAllCategories(): Promise<CategoryType[] | undefined> {
    try {
        const response = await fetch("https://ecommerce.routemisr.com/api/v1/categories", { cache: "force-cache" });
        const categories = await response.json();
        return categories.data;
    } catch (error) {
        console.error("Error fetching categories:", error);
    }
}

export async function getAllBrands(): Promise<BrandType[] | undefined> {
    try {
        // if API does not provide brand endpoint, use mock data
        const response = await fetch("https://ecommerce.routemisr.com/api/v1/brands", { cache: "force-cache" });
        const brands = await response.json();
        return brands.data;
    } catch (error) {
        console.warn("Brand API not available - returning static brands", error);
        return [
            { _id: '1', name: 'Canon', slug: 'canon', image: '/brands/canon.png' },
            { _id: '2', name: 'Dell', slug: 'dell', image: '/brands/dell.png' },
            { _id: '3', name: 'Lenovo', slug: 'lenovo', image: '/brands/lenovo.png' },
            { _id: '4', name: 'Sony', slug: 'sony', image: '/brands/sony.png' },
            { _id: '5', name: 'Infinix', slug: 'infinix', image: '/brands/infinix.png' },
            { _id: '6', name: 'Realme', slug: 'realme', image: '/brands/realme.png' },
        ];
    }
}