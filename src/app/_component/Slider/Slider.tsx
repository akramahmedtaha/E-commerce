"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import Image from "next/image";
import { Category } from "@/types/cart-response";

export default function Slider({ categories }: { categories: Category[] }) {
  return (
    <>
    <h2 className=" text-center text-4xl text-white bg-blue-600 border-2 rounded-xl 
          shadow-2xl font-bold font-mono mt-5">Product Categories</h2>
    <div className="p-2">
      <Swiper
        spaceBetween={0}
        slidesPerView={3}
        onSlideChange={() => console.log("slide change")}
        onSwiper={(swiper) => console.log(swiper)}
        modules={[Autoplay]}
        autoplay={{ delay: 5000, disableOnInteraction: false,}}
      >
        {categories.map ((category)=>(
            <SwiperSlide key={category._id}>
          <Image
            className="w-full h-105"
            src={category.image}
            alt={category.name}
            width={400}
            height={500}
          />
          <h2 className=" text-center text-4xl text-white bg-blue-600 border-2 rounded-3xl 
          shadow-2xl font-bold font-mono
          ">{category.name}</h2>
        </SwiperSlide>
        ))}
      </Swiper>
    </div>
    </>
  );
}
