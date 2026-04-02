'use client'
// Import Swiper React components
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination} from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function MySwiper({ imagesList, slidesPerView = 1, spaceBetween = 50 }: { imagesList: string[]; slidesPerView?: number; spaceBetween?: number }) {
    return (
        <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={spaceBetween}
            slidesPerView={slidesPerView}
            loop
            navigation
            pagination={{ clickable: true, renderBullet: (index, className) => {
                return `<span class="${className} !bg-white !w-5 !h-5 rounded-full"></span>`;
            }, bulletActiveClass: '!w-10 !bg-white !opacity-100 !rounded-xl'}}
        >
            {imagesList.map((imgSrc, index) => (
                <SwiperSlide key={`${imgSrc}-${index}`}>
                    <div className="relative w-full h-75">
                        <Image src={imgSrc} alt="" fill className='object-cover' unoptimized />
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
};
