import React, { useEffect } from "react";
import { HeartHandshake, Home, Stethoscope, Users } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const services = [
  {
    icon: <Stethoscope size={26} />,
    title: "Health Care",
    desc: "Regular medical checkups, emergency support, and health monitoring to ensure the well-being of every resident.",
  },
  {
    icon: <Home size={26} />,
    title: "Resident Care",
    desc: "A safe, comfortable, and homely environment where seniors feel respected and secure.",
  },
  {
    icon: <Users size={26} />,
    title: "Nursing Care",
    desc: "Dedicated nursing staff providing personalized care and daily assistance.",
  },
  {
    icon: <HeartHandshake size={26} />,
    title: "Quality Support",
    desc: "Emotional support, companionship, and engaging activities for happiness.",
  },
];

const ServiceSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="w-full bg-white py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto text-center">

        {/* ===== HEADING ===== */}
        <h2
          className="text-2xl md:text-4xl font-bold text-gray-900 leading-snug"
          data-aos="fade-up"
        >
          Our Services Can Help Make Your Seniors{" "}
          <span className="text-[#DD6D47]">Happy</span>
        </h2>

        {/* ===== SERVICES GRID ===== */}
        <div className="mt-16 grid sm:grid-cols-2 md:grid-cols-4 gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 150}
              className="group bg-white p-6 rounded-2xl border border-[#f1d2c7] shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-3 hover:bg-[#fff8f5]"
            >

              {/* ===== ICON 3D FLIP ===== */}
              <div className="w-16 h-16 mx-auto mb-5 perspective">
                <div className="relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] transform-style group-hover:rotate-y-180">

                  {/* FRONT */}
                  <div className="absolute inset-0 flex items-center justify-center rounded-full bg-[#fbe1d8] text-[#DD6D47] backface-hidden">
                    {service.icon}
                  </div>

                  {/* BACK */}
                  <div className="absolute inset-0 flex items-center justify-center rounded-full bg-[#DD6D47] text-white rotate-y-180 backface-hidden">
                    {service.icon}
                  </div>

                </div>
              </div>

              {/* ===== TITLE ===== */}
              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-[#DD6D47] transition">
                {service.title}
              </h3>

              {/* ===== DESC ===== */}
              <p className="text-sm text-gray-600 leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}

        </div>
      </div>

      {/* ===== CUSTOM 3D CSS ===== */}
      <style>
        {`
          .perspective {
            perspective: 1000px;
          }
          .transform-style {
            transform-style: preserve-3d;
          }
          .backface-hidden {
            backface-visibility: hidden;
          }
          .group-hover\\:rotate-y-180:hover {
            transform: rotateY(180deg);
          }
          .rotate-y-180 {
            transform: rotateY(180deg);
          }
        `}
      </style>
    </section>
  );
};

export default ServiceSection;