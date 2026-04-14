import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const AboutInfo = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="w-full bg-white py-20 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

        {/* ===== IMAGE ===== */}
        <div className="relative" data-aos="fade-right">
          
          {/* Background Glow */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#DD6D47]/20 blur-3xl rounded-full"></div>

          <img
            src="/about2.jpg" // 👉 replace with your image
            alt="Vruddhashram Care"
            className="rounded-3xl shadow-xl object-cover w-full h-[400px]"
          />
        </div>

        {/* ===== CONTENT ===== */}
        <div data-aos="fade-left">

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
            A Place Where Care Feels Like{" "}
            <span className="text-[#DD6D47]">Home</span>
          </h2>

          {/* Paragraph 1 */}
          <p className="mt-6 text-gray-600 text-base md:text-lg leading-relaxed text-justify">
            Shri Swami Samarth Vruddhashram is a dedicated home for elderly 
            individuals who deserve dignity, comfort, and emotional support in 
            every stage of life. For over two decades, the organization has been 
            committed to creating a safe and nurturing environment where senior 
            citizens are not only cared for but also respected and valued as 
            family members.
          </p>

          {/* Paragraph 2 */}
          <p className="mt-4 text-gray-600 text-base md:text-lg leading-relaxed text-justify">
            The vruddhashram focuses on holistic well-being by providing 
            comfortable living spaces, regular health monitoring, and 
            compassionate companionship. Every effort is made to ensure that 
            residents experience a sense of belonging, peace, and happiness 
            in their daily lives.
          </p>

          {/* Paragraph 3 */}
          <p className="mt-4 text-gray-600 text-base md:text-lg leading-relaxed text-justify">
            With years of trust and dedication, Shri Swami Samarth 
            Vruddhashram continues to stand as a symbol of care, humanity, 
            and unwavering support for the elderly community.
          </p>

        </div>

      </div>
    </section>
  );
};

export default AboutInfo;