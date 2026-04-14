import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Heart, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
const navigate = useNavigate();

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <section className="relative w-full bg-[#fff8f5] py-12 sm:py-16 md:py-18 px-4 sm:px-6 md:px-12 lg:px-20 overflow-hidden">

      {/* ===== BACKGROUND SHAPES ===== */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-[#DD6D47]/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-10 right-10 w-52 h-52 bg-[#f3b19c]/30 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center md:ml-24">

        {/* ===== LEFT CONTENT ===== */}
        <div data-aos="fade-right" className="text-center md:text-left">

          {/* Tag */}
          <span className="inline-block bg-[#f3b19c] text-[#8a3c25] text-xs sm:text-sm font-semibold px-4 py-1 rounded-full mb-4">
            #1 Elder Care Support
          </span>

          {/* Heading */}
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-tight text-gray-900">
            Caring Hands for a{" "}
            <span className="text-[#DD6D47]">Dignified Life</span>
          </h1>

          {/* Subtext */}
          <p className="mt-4 sm:mt-5 text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
            At{" "}
            <span className="font-semibold text-[#DD6D47]">
              Shri Swami Samarth Vruddhashram
            </span>
            , we provide compassionate care, emotional support, and a safe home
            for elderly individuals.
          </p>

          {/* ===== MINI STATS ===== */}
          <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-4">

            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
              <Users size={16} className="text-[#DD6D47]" />
              <span className="text-xs sm:text-sm font-medium">
                100+ Residents
              </span>
            </div>

            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
              <Heart size={16} className="text-[#DD6D47]" />
              <span className="text-xs sm:text-sm font-medium">
                24/7 Care
              </span>
            </div>

          </div>

          {/* Button */}
          <button
          onClick={() => navigate("contact")}
          className="mt-6 sm:mt-8 bg-gradient-to-r from-[#DD6D47] to-[#b94e2f] text-white px-6 py-2 sm:px-7 sm:py-3 rounded-full text-sm sm:text-base font-semibold hover:scale-105 transition">
            Connet With Us
          </button>

        </div>

        {/* ===== RIGHT IMAGE ===== */}
        <div
          className="relative flex justify-center md:justify-end"
          data-aos="fade-left"
        >

          {/* Background shape */}
          <div className="absolute w-[80%] sm:w-[85%] md:w-[90%] h-[80%] sm:h-[85%] md:h-[90%] bg-[#f3b19c] rounded-[2rem] -z-10 blur-2xl opacity-40"></div>

          <img
            src="/hero.png"
            alt="Elder Care"
            className="w-[85%] sm:w-[70%] md:w-full max-h-[350px] sm:max-h-[420px] md:max-h-[500px] object-contain rounded-3xl"
          />

          {/* ===== FLOATING CARD ===== */}
          <div
            className="absolute bottom-4 left-4 md:bottom-10 md:left-10 bg-white p-4 rounded-xl shadow-lg"
            data-aos="zoom-in"
            data-aos-delay="300"
          >
            <p className="text-sm font-semibold text-gray-900">
              Trusted Care
            </p>
            <p className="text-xs text-gray-500">
              Safe & Loving Environment
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;