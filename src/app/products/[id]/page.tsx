import Image from 'next/image';
import { getSpecificProduct } from '_/api/services/route.services';
import { FaStar } from 'react-icons/fa';

export default async function ProductDetails({ params }: { params: Promise<{ id: string }> }) {

    const id = (await params).id;
    const productDetails = await getSpecificProduct(id);


    return (
        <div className='grid grid-cols-4 items-start gap-4'>
            <div className='col-span-1'>
                <div className="relative w-full h-80 mb-4">
                    <Image src={productDetails?.imageCover || ''} alt={productDetails?.title || ''} fill className="object-cover" unoptimized />
                </div>
                <div className='flex gap-2'>
                    {productDetails?.images.map((img, index) => (
                        <div key={`${productDetails?._id}-${index}`} className='relative w-1/4 h-24'>
                            <Image src={img} alt={`${productDetails?.title} ${index + 1}`} fill className='object-cover' unoptimized />
                        </div>
                    ))}
                </div>

            </div>

            <div className='col-span-3'>
                <h2 className="text-2xl font-bold mb-2">{productDetails?.title}</h2>
                <h4 className='text-gray-500 mb-4'>{productDetails?.category.name}</h4>
                <h4>Brand: {productDetails?.brand.name}</h4>
                <h5 className='font-bold text-xl'> {productDetails?.priceAfterDiscount ? <>
                    <span className='text-red-500 line-through me-2'>LE{productDetails.price}</span>
                    <span>LE{productDetails.priceAfterDiscount}</span>
                </> : <span>LE{productDetails?.price}</span>}</h5>
                <p className='mb-4'>{productDetails?.description}</p>
                <div className='flex gap-1 items-center'>
                    <FaStar size={20} className='inline-block text-yellow-500' />
                    <p>{productDetails?.ratingsAvg} <span>{`(${productDetails?.ratingsQuantity})`}</span></p>
                </div>

            </div>
        </div>
    )
}
