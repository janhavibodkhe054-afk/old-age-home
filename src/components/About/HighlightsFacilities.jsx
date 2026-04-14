import React, { useEffect } from "react";
import {
  Home,
  ShieldCheck,
  HeartPulse,
  Utensils,
  Activity,
  Stethoscope,
  Users,
  MessageCircle,
  Ambulance,
  WashingMachine,
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";

const highlights = [
  {
    title: "Homely Environment",
    icon: <Home size={20} />,
    img: "https://kartavyaoldagehome.com/wp-content/uploads/2025/09/Homely-Environment.png",
  },
  {
    title: "24×7 Care",
    icon: <HeartPulse size={20} />,
    img: "https://kartavyaoldagehome.com/wp-content/uploads/2025/09/247-Care.png",
  },
  {
    title: "Safe Infrastructure",
    icon: <ShieldCheck size={20} />,
    img: "https://kartavyaoldagehome.com/wp-content/uploads/2025/09/Safe-Infrastructure.png",
  },
  {
    title: "Healthy Meals",
    icon: <Utensils size={20} />,
    img: "https://kartavyaoldagehome.com/wp-content/uploads/2025/09/Healthy-Meals.png",
  },
  {
    title: "Regular Doctor Visit",
    icon: <Stethoscope size={20} />,
    img: "https://kartavyaoldagehome.com/wp-content/uploads/2025/09/Regular-Doctor-Visit.png",
  },
  {
    title: "Physiotherapy Care",
    icon: <Activity size={20} />,
    img: "https://kartavyaoldagehome.com/wp-content/uploads/2025/09/Physiotherapy-Care.png",
  },
  {
    title: "Engaging Activity",
    icon: <Users size={20} />,
    img: "https://kartavyaoldagehome.com/wp-content/uploads/2025/09/Engaing-Activity.png",
  },
  {
    title: "Counseling Support",
    icon: <MessageCircle size={20} />,
    img: "https://kartavyaoldagehome.com/wp-content/uploads/2025/09/Counseling-Support.png",
  },
  {
    title: "Ambulance Service",
    icon: <Ambulance size={20} />,
    img: "https://kartavyaoldagehome.com/wp-content/uploads/2025/09/ambulance.png",
  },
  {
    title: "Laundry",
    icon: <WashingMachine size={20} />,
    img: "https://kartavyaoldagehome.com/wp-content/uploads/2025/09/Laundry.png",
  },
];

const HighlightsWithImages = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section className="w-full bg-white py-24 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto text-center">

        {/* Heading */}
        <h2
          className="text-3xl md:text-4xl font-bold text-gray-900"
          data-aos="fade-up"
        >
          Center <span className="text-[#DD6D47]">Highlights</span>
        </h2>

        {/* GRID */}
        <div className="mt-16 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">

          {highlights.map((item, index) => (
            <div
              key={index}
              data-aos="zoom-in"
              data-aos-delay={index * 100}
              className="group flex flex-col items-center text-center"
            >

              {/* IMAGE CIRCLE */}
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

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default HighlightsWithImages;