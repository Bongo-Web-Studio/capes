"use client";

import React from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
// Import required modules
import { Navigation, Mousewheel } from "swiper/modules";
import { ChevronRight } from "lucide-react";

export default function Gallery() {
  const products = [
    {
      name: "MagLock Car Mount",
      img: "https://www.capesindia.com/cdn/shop/files/Mockuplite.png?v=1728899631&width=600",
    },
    {
      name: "MagLock Wallet",
      img: "https://www.capesindia.com/cdn/shop/files/magsafe-wallate-pro-black-leather.png?v=1735189838&width=400",
    },
    {
      name: "IPhone  MagSafe Case",
      img: "https://www.capesindia.com/cdn/shop/files/iPhone17Pro_Max_ClearArmour_Orange.png?v=1758004205&width=800",
    },
    {
      name: "Mac  Mini Skins & Wraps",
      img: "/apple-mac-mini-m2-2022-top-aqua.svg",
    },
    { name: "Apple Watch  Skins", img: "/watch.png" },
    { name: "Sony Skins & Wraps", img: "/sony.png" },
    { name: "Earphones Skins ", img: "/airpodskin.png" },
    { name: "Car Key Skins", img: "/carkeyskins.png" },
    { name: "Headphone Skins", img: "/headphone.png" },
    { name: "Iphone Skins", img: "/iphoneskin.png" },
  ];

  return (
    <div className="relative  bg-[#FFFFFF] font-sans overflow-hidden">
      <div className="w-full mx-auto px-16 py-10  ">
        {/* --- Header Section --- */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-16  ">
          {/* Left: Store Title with Gradient Text */}
          <div className="flex items-center">
            <h1 className="text-6xl font-bold leading-[0.8] tracking-tight text-neutral-900   ">
              <div
                style={{ fontFamily: "InstrumentSerif" }}
                className="text-[#004BF6] text-2xl  font-normal ml-1 italic"
              >
                New
              </div>
              Our Product
            </h1>
          </div>
        </div>

        {/* --- Carousel Section (Swiper) --- */}
        <div className="relative group">
          <Swiper
            modules={[Navigation, Mousewheel]}
            spaceBetween={60}
            slidesPerView={"auto"}
            mousewheel={true}
            navigation={{
              nextEl: ".custom-next-button",
              prevEl: null, // No previous button needed usually for start
            }}
            className="!pb-12 !px-2"
          >
            {products.map((item, index) => (
              <SwiperSlide
                key={index}
                className="!w-auto flex flex-col items-center justify-center  cursor-pointer "
              >
                <div className="w-[150px] h-[150px] flex items-center justify-center mb-4 ">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-contain "
                  />
                </div>
                <span className="text-md font-medium text-[#1D1D1F]  text-center  ">
                  {item.name}
                </span>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
