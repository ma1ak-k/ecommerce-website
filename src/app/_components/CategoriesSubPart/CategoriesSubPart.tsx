import React from 'react'
import Image from 'next/image';
import Link from 'next/link';
import { getAllCategories } from '_/api/services/route.services';

export default async function CategoriesSubPart() {

    const categories = await getAllCategories();

    return (
        <div className=''>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-4xl font-extrabold"><span className="text-emerald-500">Shop By</span> Category</h2>
                <Link href="/categories" className="text-emerald-600 font-semibold">View All Categories →</Link>
            </div>

            <div className='grid grid-cols-6 gap-4 mt-4'>
                {categories?.map(category => <div key={category._id} className='rounded-lg p-4 flex flex-col justify-center items-center hover:box-shadow-lg'>
                    <div className="relative rounded-full overflow-hidden w-30 h-30 mb-4">
                        <Image
                            src={category.image}
                            alt={category.name}
                            fill
                            className="object-cover"
                            unoptimized
                        />
                    </div>
                    <h2 className="text-lg font-semibold">{category.name}</h2>
                </div>)}
            </div>

        </div>
    )
}
