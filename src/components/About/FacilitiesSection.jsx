import React, { useEffect } from "react";
import {
  Bed,
  Activity,
  Trees,
  Utensils,
  Camera,
  DoorOpen,
  Brain,
  Smile,
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const facilities = [
  {
    title: "Superior Rooms",
    icon: <Bed size={20} />,
    img: "https://kartavyaoldagehome.com/wp-content/uploads/2025/09/Superior-Rooms.png",
  },
  {
    title: "Daily Activity",
    icon: <Activity size={20} />,
    img: "https://kartavyaoldagehome.com/wp-content/uploads/2025/09/Daily-Activity.png",
  },
  
  {
    title: "In-House Kitchen",
    icon: <Utensils size={20} />,
    img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f",
  },
  {
    title: "CCTV Camera",
    icon: <Camera size={20} />,
    img: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc",
  },
 
  {
    title: "Dementia Care",
    icon: <Brain size={20} />,
    img: "https://images.unsplash.com/photo-1584515933487-779824d29309",
  },
  {
    title: "Friendly Environment",
    icon: <Smile size={20} />,
    img: "https://images.unsplash.com/photo-1573497161161-c3b7d7f8d6e6",
  },
];

const FacilitiesSection = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="w-full bg-[#fff8f5] py-24 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2
          className="text-3xl md:text-4xl font-bold text-gray-900"
          data-aos="fade-up"
        >
          Facilities <span className="text-[#DD6D47]">We Offer</span>
        </h2>

        {/* GRID */}
        <div className="mt-16 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {facilities.map((item, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 120}
              className="group flex flex-col items-center text-center"
            >
              {/* IMAGE */}
              <div className="relative w-24 h-24">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover rounded-full shadow-md group-hover:scale-110 transition duration-500"
                />

                {/* ICON OVERLAY */}
                <div className="absolute bottom-0 right-0 w-8 h-8 flex items-center justify-center bg-[#DD6D47] text-white rounded-full shadow-md group-hover:scale-110 transition">
                  {item.icon}
                </div>
              </div>

              {/* TITLE */}
              <p className="mt-4 text-sm font-semibold text-gray-800 group-hover:text-[#DD6D47] transition">
                {item.title}
              </p>

              {/* HOVER GLOW */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSection;
