import React, { useEffect } from "react";
import { Heart, Users, Home, Shield } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";

const About = () => {
const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="w-full bg-[#fff8f5] py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">

        {/* ===== LEFT VISUAL ===== */}
        <div className="relative" data-aos="fade-right">

          {/* Image */}
          <img
            src="homeabout.jpg"
            alt="About"
            className="rounded-3xl shadow-xl w-full h-[260px] sm:h-[350px] md:h-auto max-h-[500px] object-cover"
          />

          {/* Floating Card 1 */}
          <div
            className="
              absolute 
              bottom-2 left-2 
              sm:-bottom-6 sm:-left-4 
              md:-bottom-8 md:-left-6 
              bg-white p-3 sm:p-4 rounded-xl shadow-lg flex items-center gap-2 sm:gap-3
            "
            data-aos="zoom-in"
            data-aos-delay="300"
          >
            <div className="bg-[#fbe1d8] p-2 rounded-full text-[#DD6D47]">
              <Users size={18} />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-semibold">100+ Seniors</p>
              <p className="text-[10px] sm:text-xs text-gray-500">
                Cared with Love
              </p>
            </div>
          </div>

          {/* Floating Card 2 */}
          <div
            className="
              absolute 
              top-2 right-2 
              sm:-top-6 sm:-right-4 
              md:-top-8 md:-right-6 
              bg-white p-3 sm:p-4 rounded-xl shadow-lg flex items-center gap-2 sm:gap-3
            "
            data-aos="zoom-in"
            data-aos-delay="500"
          >
            <div className="bg-[#fbe1d8] p-2 rounded-full text-[#DD6D47]">
              <Heart size={18} />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-semibold">24/7 Support</p>
              <p className="text-[10px] sm:text-xs text-gray-500">
                Always Available
              </p>
            </div>
          </div>

          {/* Glow */}
          <div className="absolute -z-10 w-[200px] sm:w-[260px] md:w-[300px] h-[200px] sm:h-[260px] md:h-[300px] bg-[#DD6D47] opacity-20 blur-3xl rounded-full -top-10 -left-10"></div>

        </div>

        {/* ===== RIGHT CONTENT ===== */}
        <div data-aos="fade-left" className="text-center md:text-left">

          <span className="text-xs sm:text-sm font-semibold text-[#DD6D47] uppercase tracking-wider">
            About Us
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-900 mt-3 leading-tight">
            A Home Filled with Care, Respect &{" "}
            <span className="text-[#DD6D47]">Dignity</span>
          </h2>

          <p className="mt-4 sm:mt-6 text-gray-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto md:mx-0 ">
            <span className="font-semibold text-[#DD6D47]">
              Shri Swami Samarth Vruddhashram
            </span>{" "}
            is dedicated to providing a safe, loving, and supportive environment 
            for elderly individuals. We believe that every senior deserves to live 
            with dignity, emotional security, and happiness.
          </p>

          <p className="mt-3 sm:mt-4 text-gray-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto md:mx-0">
            Our mission is not just care, but companionship — creating a family-like 
            atmosphere where residents feel valued, respected, and connected.
          </p>

          {/* FEATURES */}
          <div className="mt-6 sm:mt-8 grid sm:grid-cols-2 gap-4 sm:gap-6">

            <div className="flex items-start gap-3 justify-center md:justify-start">
              <div className="bg-[#fbe1d8] p-2 rounded-full text-[#DD6D47]">
                <Home size={18} />
              </div>
              <div className="text-left">
                <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
                  Comfortable Living
                </h4>
                <p className="text-xs sm:text-sm text-gray-600">
                  Safe & homely environment
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 justify-center md:justify-start">
              <div className="bg-[#fbe1d8] p-2 rounded-full text-[#DD6D47]">
                <Shield size={18} />
              </div>
              <div className="text-left">
                <h4 className="font-semibold text-gray-900 text-sm sm:text-base">
                  Secure Care
                </h4>
                <p className="text-xs sm:text-sm text-gray-600">
                  24/7 monitoring & safety
                </p>
              </div>
            </div>

          </div>

          {/* CTA */}
          <button
            className="mt-6 sm:mt-8 bg-gradient-to-r from-[#DD6D47] to-[#b94e2f] text-white px-5 py-2 sm:px-6 sm:py-3 rounded-full text-sm sm:text-base font-semibold shadow-md hover:scale-105 transition"
            data-aos="zoom-in"
            onClick={() => navigate("/about")}
          >
            Learn More
          </button>

        </div>

      </div>
    </section>
  );
};

export default About;