import React from "react";

const AboutHero = () => {
  return (
    <section className="relative w-full h-[220px] md:h-[260px] flex items-center justify-center overflow-hidden">

      {/* ===== BACKGROUND IMAGE ===== */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('abouthero.jpg')",
        }}
      ></div>

      {/* ===== OVERLAY ===== */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-[#DD6D47]/70"></div>

      {/* ===== CONTENT ===== */}
      <div className="relative z-10 text-center text-white px-4">

        {/* Title */}
        <h1 className="text-2xl md:text-4xl font-bold tracking-wide">
          About Us
        </h1>

        {/* Breadcrumb */}
        <p className="mt-2 text-sm md:text-base text-gray-200">
          <span className="hover:text-[#f3b19c] cursor-pointer transition">
            Home
          </span>{" "}
          /{" "}
          <span className="text-[#f3b19c] font-medium">
            About
          </span>
        </p>

      </div>

      {/* ===== BOTTOM CURVE (optional premium touch) ===== */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 500 80"
          preserveAspectRatio="none"
          className="w-full h-[50px]"
        >
          <path
            d="M0,0 C150,80 350,0 500,80 L500,0 L0,0 Z"
            className="fill-[#fff8f5]"
          ></path>
        </svg>
      </div>

    </section>
  );
};

export default AboutHero;