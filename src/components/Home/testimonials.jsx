import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Anjali Patil",
    role: "Volunteer",
    text: "The love and care provided here is truly heartwarming. Every elder is treated like family with dignity and respect.",
  },
  {
    name: "Rajesh Sharma",
    role: "Donor",
    text: "I have seen the impact of this organization closely. Their dedication towards elderly care is inspiring.",
  },
  {
    name: "Meena Kulkarni",
    role: "Family Member",
    text: "My mother feels safe, happy, and respected here. It gives us peace of mind knowing she is in good hands.",
  },
];

const TestimonialSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  return (
    <section className="relative w-full py-28 px-6 md:px-12 lg:px-20 overflow-hidden">

      {/* ===== BACKGROUND IMAGE ===== */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://img.freepik.com/premium-photo/subtle-pink-abstract-background-illustration-soft-hues-gradient-texture-design_1125044-40662.jpg?semt=ais_hybrid&w=740&q=80')",
        }}
      ></div>

      {/* ===== LIGHT OVERLAY ===== */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>

      {/* ===== FLOATING BLUR ===== */}
      <div className="absolute top-20 left-20 w-40 h-40 bg-[#DD6D47]/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 bg-[#f3b19c]/20 blur-3xl rounded-full"></div>

      {/* ===== CONTENT ===== */}
      <div className="relative z-10 max-w-7xl mx-auto text-center">

        {/* Heading */}
        <h2
          className="text-3xl md:text-5xl font-bold text-gray-900"
          data-aos="fade-up"
        >
          What People Say About{" "}
          <span className="text-[#DD6D47]">Us</span>
        </h2>

        <p
          className="mt-4 text-gray-600 max-w-2xl mx-auto"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Real stories of care, trust, and compassion from our extended family.
        </p>

        {/* ===== CARDS ===== */}
        <div className="mt-20 flex flex-col md:flex-row items-center justify-center gap-8">

          {testimonials.map((item, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 200}
              className={`
                relative group bg-white/80 backdrop-blur-md border border-[#f1d2c7] 
                rounded-3xl p-6 text-left text-gray-800 shadow-lg 
                transition-all duration-500 
                ${index === 1 ? "md:scale-110 z-10" : "md:scale-95"}
                hover:scale-110 hover:shadow-xl
              `}
            >

              {/* Glow */}
              <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 bg-[#DD6D47]/10 blur-xl"></div>

              {/* Quote */}
              <Quote className="text-[#DD6D47] mb-4 group-hover:scale-125 transition duration-500" />

              {/* Text */}
              <p className="text-sm leading-relaxed text-gray-600 relative z-10">
                "{item.text}"
              </p>

              {/* User */}
              <div className="mt-6 flex items-center gap-3 relative z-10">
                
                <div className="w-11 h-11 rounded-full bg-gradient-to-r from-[#DD6D47] to-[#b94e2f] flex items-center justify-center text-white font-bold shadow-md">
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-900">
                    {item.name}
                  </h4>
                  <p className="text-xs text-gray-500">{item.role}</p>
                </div>

              </div>

            </div>
          ))}

        </div>

        {/* Bottom Tag */}
        <div
          className="mt-14 inline-block bg-white/70 backdrop-blur-md border border-[#f1d2c7] px-6 py-2 rounded-full text-gray-700 text-sm tracking-wide shadow-md"
          data-aos="zoom-in"
          data-aos-delay="300"
        >
          ✦ Trusted by Families • Loved by Elders ✦
        </div>

      </div>
    </section>
  );
};

export default TestimonialSection;