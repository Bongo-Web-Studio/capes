"use client";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const products = [
  {
    name: "MagSafe Case",
    title: " iPhone 17 Pro Max Clear Armour Anti-Yellow MagSafe Case",
    badge: "Apple IntelligenceΔ",
    price: "₹1099*",
    img: "https://www.capesindia.com/cdn/shop/files/iPhone17Pro_Max_ClearArmour_Orange.png?v=1758004205&width=600",
  },
  {
    name: " MagSafe Case",
    title: "iPhone 17 Air Clear Armour Anti-Yellow MagSafe Case",
    badge: "Apple IntelligenceΔ",
    price: "₹1599",
    img: "https://www.capesindia.com/cdn/shop/files/iPhone17Air_ClearArmour_White.png?v=1757154526&width=600",
  },
  {
    name: " MagSafe Case",
    title: "iPhone 17 Clear Armour Anti-Yellow MagSafe Case",
    badge: "Apple IntelligenceΔ",
    price: "₹999",
    img: "https://www.capesindia.com/cdn/shop/files/iPhone17_ClearArmour_White.png?v=1757154609&width=600",
  },

  {
    name: "MagSafe Case",
    title: "iPhone 16 Pro Max Clear Armour Anti-Yellow MagSafe Case",
    badge: "Apple IntelligenceΔ",
    price: "₹1099",
    img: "https://www.capesindia.com/cdn/shop/files/iPhone16Pro_WhiteClearArmour.png?v=1741170210&width=600",
  },
];

export default function Swaiper2() {
  return (
    <section className="w-full  mx-auto px-16 py-10 bg-white">
      <div className="">
        <h2 className="text-3xl md:text-6xl font-semibold mb-6 text-neutral-900">
          Clear Armour Case.
          <span
            style={{ fontFamily: "InstrumentSerif" }}
            className="text-[#004BF6] text-2xl font-light italic  ml-2"
          >
            100 Year Anti-Yellow Warranty.
          </span>
        </h2>

        <div className="relative">
          <Swiper
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            pagination={{ clickable: true }}
            slidesPerView={3}
            spaceBetween={24}
            breakpoints={{
              320: { slidesPerView: 1.05, spaceBetween: 16 },
              640: { slidesPerView: 1.5 },
              900: { slidesPerView: 2.1 },
              1200: { slidesPerView: 3.5 },
            }}
          >
            {products.map((p, i) => (
              <SwiperSlide key={i}>
                <Card {...p} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

function Card({
  title,
  price,
  img,
  name,
}: {
  title: string;
  name: string;
  price: string;
  img: string;
}) {
  return (
    <div className="   h-[520px] overflow-hidden   border border-gray-200  ">
      {/* Card content */}
      <div className=" h-full flex flex-col">
        <div className="w-full h-[70%]  bg-white relative">
          <img src={img} alt={title} className=" w-full h-full " />

          <div className="absolute bottom-2 left-0 bg-red-600 text-white px-2 py-1 ">
            <h1>-6%</h1>
          </div>
        </div>
        <div className="h-[30%] p-3">
          <div className="h-[76%]">
            <h1>
              <span className="text-lg font-bold text-neutral-900 ">
                {name}
              </span>
            </h1>
            <h3 className="text-xl f text-neutral-800 mb-2 line-clamp-2  ">
              {title}
            </h3>
          </div>
          <div className="text-lg font-medium   h-[20%]">
            <span className="text-red-600  font-semibold "> {price}</span>

            <span className="text-gray-600 text-sm font-light ml-2 line-through">
              {" "}
              {price}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
