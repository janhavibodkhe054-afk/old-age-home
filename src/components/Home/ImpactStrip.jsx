import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const ImpactStrip = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  return (
    <section className="relative w-full h-[50vh] flex items-center justify-center overflow-hidden">

      {/* ===== BACKGROUND IMAGE (FIXED / PARALLAX) ===== */}
      <div
        className="absolute inset-0 bg-fixed bg-center bg-cover"
        style={{
          backgroundImage:
            "url('https://give.do/blog/wp-content/uploads/2019/10/10-old-age-homes-in-India-for-abandoned-senior-citizens.png')",
        }}
      ></div>

      {/* ===== DARK + COLOR OVERLAY ===== */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-[#DD6D47]/50"></div>

      {/* ===== CONTENT ===== */}
      <div
        className="relative z-10 text-center px-6 max-w-3xl"
        data-aos="zoom-in"
      >
        <h2 className="text-2xl md:text-4xl font-bold text-white leading-snug">
          A Place Where Every Elder Feels{" "}
          <span className="text-[#f3b19c]">Valued & Loved</span>
        </h2>

        <p className="mt-4 text-sm md:text-base text-gray-200">
          Creating a peaceful, respectful, and caring environment for those who
          once cared for us.
        </p>

       
      </div>

      {/* ===== GLASS CARD EFFECT (INNOVATIVE TOUCH) ===== */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 backdrop-blur-md bg-white/10 border border-white/20 px-6 py-3 rounded-full text-white text-xs tracking-wide shadow-lg">
        ✦ Compassion • Care • Dignity ✦
      </div>
    </section>
  );
};

export default ImpactStrip;