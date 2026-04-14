import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const AshramInfoSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="w-full bg-[#fff8f5] py-32 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">

        {/* ===== LEFT CONTENT ===== */}
        <div data-aos="fade-right" className="relative">

          {/* Glow */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#DD6D47]/20 blur-3xl rounded-full"></div>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
            Shri Swami Samarth Vruddhashram
          </h2>

          <p className="mt-3 text-[#DD6D47] font-medium">
            (A Home for Grandparents)
          </p>

          <p className="mt-6 text-gray-600 leading-relaxed text-lg text-justify">
            A place built with love, care, and a sense of belonging, where elderly 
            individuals can live peacefully and with dignity. This ashram is not just 
            a shelter, but a home where every senior is treated with respect, warmth, 
            and compassion.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed text-lg text-justify">
            At Shri Swami Samarth Vruddhashram, we ensure a safe and supportive 
            environment where elders receive emotional care, proper nutrition, 
            and a feeling of family. We invite you to visit once and experience 
            the warmth and care that words cannot fully express.
          </p>

          {/* Highlight Badge */}
          <div className="mt-8 inline-block bg-[#DD6D47] text-white px-6 py-2 rounded-full text-sm shadow-md">
            ✦ Serving with Care for 22+ Years ✦
          </div>

          {/* Contact */}
          <p className="mt-6 text-gray-700 font-medium">
            Contact: +91 97026032654, +91 9022274769
          </p>
        </div>

        {/* ===== RIGHT SCHEDULE CARD ===== */}
        <div
          data-aos="fade-left"
          className="bg-white rounded-3xl shadow-xl border border-[#f1d2c7] p-6 relative"
        >

          {/* Title */}
          <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
            Daily Routine
          </h3>

          {/* Table */}
          <div className="space-y-3 text-sm">

            {[
              ["6:30 AM", "Turmeric Water"],
              ["7:30 AM", "Tea & Biscuits"],
              ["9:00 AM", "Breakfast"],
              ["12:30 – 1:00 PM", "Lunch (Chapati, Vegetables, Dal-Rice, Salad, Buttermilk)"],
              ["4:00 PM", "Evening Tea"],
              ["5:00 – 6:00 PM", "Soup / Juice (Spinach-Mint Soup or Fruit Juice)"],
              ["7:00 – 8:00 PM", "Dinner (Khichdi, Kadhi, Dal-Rice, Sweet Dish)"],
              ["9:00 PM", "Rest"],
            ].map((item, index) => (
              <div
                key={index}
                className="flex justify-between gap-4 border-b border-gray-100 pb-2 hover:bg-[#fff2ed] px-2 py-1 rounded transition"
              >
                <span className="font-medium text-gray-800">
                  {item[0]}
                </span>
                <span className="text-gray-600 text-right">
                  {item[1]}
                </span>
              </div>
            ))}

          </div>

          {/* Glow */}
          <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#DD6D47]/20 blur-2xl rounded-full"></div>

        </div>

      </div>
    </section>
  );
};

export default AshramInfoSection;