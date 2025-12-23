import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import Teams from "./Teams";

const services = [
  {
    id: 1,
    title: "UX Design",
    desc: "Crafting seamless user experiences with elegant and intuitive design.",
    icon: "🎨",
  },
  {
    id: 2,
    title: "Protfolio & Business Web",
    desc: "Creacting elegant, custom websites that highlight personal brands, startups, and businessess effectively",
    icon: "🅣",
  },
  {
    id: 3,
    title: "Website Maintenance",
    desc: "Ensuring your website stays secure, updated and optimized for performance",
    icon: "📐",
  },
  {
    id: 4,
    title: "Graphics Design",
    desc: "Capturing moments: A visual journey through time and emotion.",
    icon: "✏️",
  },
  {
    id: 5,
    title: "Web Development",
    desc: "Building fast, responsive, and scalable websites using modern technologies and best practices",
    icon: "✏️",
  },
  {
    id: 5,
    title: "UI Design",
    desc: "Modern interfaces built with precision and creativity.",
    icon: "🖥️",
  },
  {
    id: 6,
    title: "Front-End Development",
    desc: "Transforming UI dESIGNS into interactive, high-performance web pages with HTML, CSS and JavaScript frameworks.",
    icon: "🖥️",
  }
];

const Service = () => {
  return (
    <section className="bg-gradient-to-b from-[#f9faff] to-[#ffffff] py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold  mb-4">
            Our Services
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Tailored solutions for your success. Elevate your experience with our
            exceptional and comprehensive services today.
          </p>
        </div>

        {/* Slider */}
        <Swiper
          modules={[Navigation]}
          navigation={{
            nextEl: ".service-next",
            prevEl: ".service-prev",
          }}
          loop={true}
          spaceBetween={30}
          breakpoints={{
            320: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
        >
          {services.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="bg-[#fefeff]  rounded-2xl p-6 text-center shadow-lg hover:scale-105 transition duration-300 h-full">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full border border-amber-600 flex items-center justify-center  text-xl">
                  {item.icon}
                </div>

                <h3 className="text-black text-lg font-semibold mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-sm mb-6">
                  {item.desc.slice(0,40)}
                </p>

                <button className="border btnDsing px-4 py-2 rounded-full text-sm hover:bg-white hover:text-black transition">
                  View more
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Arrows */}
        <div className="flex justify-center gap-6 mt-12 text-gray-400 text-xl">
          <button className="service-prev cursor-pointer hover:text-amber-600 hover:text-xl transition">
           <GoArrowLeft />
          </button>
          <button className="service-next cursor-pointer hover:text-amber-600 hover:text-xl transition">
            <GoArrowRight />
          </button>
        </div>

      </div>

        <div className="mt-10">
            <Teams/>
        </div>
      
    </section>
  );
};

export default Service;
