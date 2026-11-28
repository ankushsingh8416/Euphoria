"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import { RiChatSmileAiLine } from "react-icons/ri";

const Hero = () => {
  const slides = [
    {
      desktop: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=1920&h=800&fit=crop&crop=faces,entropy&q=80&auto=format",
      mobile: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&h=1100&fit=crop&crop=faces,entropy&q=80&auto=format",
      alt: "The Bridal Edit",
    },
    {
      desktop: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&h=800&fit=crop&crop=faces,entropy&q=80&auto=format",
      mobile: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=1100&fit=crop&crop=faces,entropy&q=80&auto=format",
      alt: "New Season Arrivals",
    },
    {
      desktop: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&h=800&fit=crop&crop=faces,entropy&q=80&auto=format",
      mobile: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&h=1100&fit=crop&crop=faces,entropy&q=80&auto=format",
      alt: "Everyday Essentials",
    },
  ];

  return (
    <div className="hero relative w-full overflow-hidden">
      <Swiper
        pagination={{
          clickable: true,
        }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        modules={[Pagination, Autoplay]}
        className="w-full h-full"
        loop={true}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full">
              {/* Desktop Image */}
              <div className="hidden md:block w-full h-full">
                <Image
                  src={slide.desktop}
                  alt={slide.alt}
                  fill
                  sizes="100vw"
                  priority
                  style={{
                    objectFit: "cover",
                    objectPosition: "top",
                  }}
                />
              </div>

              {/* Mobile Image */}
              <div className="block md:hidden w-full h-full">
                <Image
                  src={slide.mobile}
                  alt={slide.alt}
                  fill
                  sizes="100vw"
                  style={{
                    objectFit: "cover",
                    objectPosition: "top",
                  }}
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>


    </div>
  );
};

export default Hero;
