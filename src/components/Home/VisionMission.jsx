import React, { useEffect } from "react";
import { Eye, Target } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const VisionMission = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="w-full bg-white py-24 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* ===== HEADING ===== */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
            Our <span className="text-[#DD6D47]">Vision & Mission</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Guiding principles that shape our care, compassion, and commitment
            towards every elder we serve.
          </p>
        </div>

        {/* ===== CONTENT ===== */}
        <div className="relative grid md:grid-cols-2 gap-12 items-center">

          {/* Connector Line */}
          <div className="hidden md:block absolute left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-[#DD6D47]/20 via-[#DD6D47] to-[#DD6D47]/20"></div>

          {/* ===== VISION ===== */}
          <div
            className="group relative bg-gradient-to-br from-[#fff8f5] to-white p-8 rounded-3xl shadow-md hover:shadow-xl transition duration-500"
            data-aos="fade-right"
          >
            {/* Glow */}
            <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 bg-[#DD6D47]/10 blur-2xl"></div>

            {/* Icon */}
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#fbe1d8] text-[#DD6D47] mb-6 transform group-hover:scale-110 transition">
              <Eye size={28} />
            </div>

            <h3
            className="text-2xl font-semibold text-gray-900 mb-3">
              Our Vision
            </h3>

            <p className="text-gray-600 leading-relaxed text-justify">
              To create a compassionate society where every elderly individual 
              lives with dignity, respect, and happiness. We envision a future 
              where no senior feels abandoned, and every life is valued equally.
            </p>

            {/* Decorative Circle */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#DD6D47]/10 rounded-full blur-2xl"></div>
          </div>

          {/* ===== MISSION ===== */}
          <div
            className="group relative bg-gradient-to-br from-white to-[#fff8f5] p-8 rounded-3xl shadow-md hover:shadow-xl transition duration-500"
            data-aos="fade-left"
          >
            {/* Glow */}
            <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 bg-[#DD6D47]/10 blur-2xl"></div>

            {/* Icon */}
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#fbe1d8] text-[#DD6D47] mb-6 transform group-hover:scale-110 transition">
              <Target size={28} />
            </div>

            <h3 className="text-2xl font-semibold text-gray-900 mb-3">
              Our Mission
            </h3>

            <p className="text-gray-600 leading-relaxed text-justify">
              Our mission is to provide holistic care, emotional support, and a 
              safe home for elderly individuals. Through dedicated service, we 
              aim to build a nurturing environment that promotes well-being, 
              companionship, and peace of mind.
            </p>

            {/* Decorative Circle */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-[#DD6D47]/10 rounded-full blur-2xl"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default VisionMission;