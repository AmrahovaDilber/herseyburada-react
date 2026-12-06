import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

import "swiper/css";
import "swiper/css/pagination";

const slides = [
  {
    to: "/products/Qadın",
    image: "/girl2.png",
    position: "object-center",
    title: "Qış kolleksiyası",
    text: "Qadın məhsullarında 50%-ə qədər endirim",
    button: "İndi al",
  },
  {
    to: "/products/Kişi",
    image: "/man3.png",
    position: "object-right",
    title: "Kişi üçün seçimlər",
    text: "Seçilmiş məhsullarda 40%-ə qədər endirim",
    button: "İndi al",
  },
];

export default function Slider() {
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      slidesPerView={1}
      loop
      pagination={{
        clickable: true,
        renderBullet: (index, className) =>
          `<span class="${className} custom-bullet"></span>`,
      }}
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      className="h-[420px] w-full sm:h-[520px] lg:h-[580px]"
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.to}>
          <div className="relative h-full w-full">
            <img
              src={slide.image}
              alt=""
              className={`absolute inset-0 h-full w-full object-cover ${slide.position}`}
            />
            <div className="absolute inset-0 bg-black/30" />
            <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 text-center text-white sm:items-start sm:text-left xl:px-0">
              <h1 className="text-4xl font-light tracking-tight sm:text-5xl lg:text-6xl">
                {slide.title}
              </h1>
              <p className="mt-3 max-w-sm text-base text-white/90 sm:text-lg">
                {slide.text}
              </p>
              <Link
                to={slide.to}
                className="mt-8 bg-white px-9 py-3 text-xs font-medium uppercase tracking-[0.2em] text-stone-900 transition-colors hover:bg-[#FF7518]"
              >
                {slide.button}
              </Link>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
