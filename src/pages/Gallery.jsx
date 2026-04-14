import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { X, Play } from "lucide-react";

const media = [
  { src: "/1.jpeg", type: "image" },
  { src: "/2.jpeg", type: "image" },
  { src: "/3.jpeg", type: "image" },
  { src: "/4.jpeg", type: "image" },
  { src: "/5.jpeg", type: "image" },
  { src: "/6.jpeg", type: "image" },
  { src: "/7.jpeg", type: "image" },
  { src: "/8.jpeg", type: "image" },
  { src: "/9.jpeg", type: "image" },
  { src: "/1.mp4", type: "video" },
  { src: "/video2.mp4", type: "video" },
  { src: "/3.mp4", type: "video" },
  { src: "/video3.mp4", type: "video" },
  { src: "/video4.mp4", type: "video" },
  { src: "/video5.mp4", type: "video" },
  { src: "/video6.mp4", type: "video" },
  { src: "/video7.mp4", type: "video" },
  
];

const Gallery = () => {
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  // ✅ Separate data
  const images = media.filter((item) => item.type === "image");
  const videos = media.filter((item) => item.type === "video");

  return (
    <section className="w-full bg-[#fff8f5] py-20 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* ===== HEADING ===== */}
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900">
            Our <span className="text-[#DD6D47]">Moments</span>
          </h2>
          <p className="mt-3 text-gray-600 max-w-xl mx-auto">
            Real stories of care, happiness, and togetherness captured in frames
          </p>
        </div>

        {/* ================= PHOTOS ================= */}
        <div className="mt-16">
          

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 auto-rows-[250px]">
            {images.map((item, index) => (
              <div
                key={index}
                data-aos="zoom-in"
                onClick={() => setPreview(item)}
                className={`relative group cursor-pointer overflow-hidden rounded-3xl 
                ${index === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
              >
                <img
                  src={item.src}
                  alt=""
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition">
                  <p className="text-sm font-semibold">View</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= VIDEOS ================= */}
        <div className="mt-24">
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-10 text-[#DD6D47]">
            Video Gallery
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {videos.map((item, index) => (
              <div
                key={index}
                data-aos="zoom-in"
                onClick={() => setPreview(item)}
                className="relative group cursor-pointer overflow-hidden rounded-3xl h-[250px]"
              >
                <video
                  src={item.src}
                  className="w-full h-full object-cover"
                  muted
                />

                {/* Play Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-md p-4 rounded-full group-hover:scale-110 transition">
                    <Play className="text-white" size={30} />
                  </div>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition"></div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ================= LIGHTBOX ================= */}
      {preview && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 px-4">

          <button
            onClick={() => setPreview(null)}
            className="absolute top-6 right-6 text-white hover:text-[#DD6D47]"
          >
            <X size={32} />
          </button>

          {preview.type === "image" && (
            <img
              src={preview.src}
              alt="preview"
              className="max-w-[95%] max-h-[85%] rounded-2xl shadow-xl"
            />
          )}

          {preview.type === "video" && (
            <video
              src={preview.src}
              controls
              autoPlay
              className="max-w-[95%] max-h-[85%] rounded-2xl shadow-xl"
            />
          )}

        </div>
      )}
    </section>
  );
};

export default Gallery;