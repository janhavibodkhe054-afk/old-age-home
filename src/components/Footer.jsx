import React from "react";
import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative bg-[#1a1a1a] text-white pt-16 sm:pt-20 pb-8 sm:pb-10 px-4 sm:px-6 md:px-12 lg:px-20 overflow-hidden">
      {/* ===== TOP GLOW ===== */}
      <div className="absolute -top-16 sm:-top-20 left-1/2 -translate-x-1/2 w-[300px] sm:w-[400px] md:w-[500px] h-[200px] sm:h-[250px] md:h-[300px] bg-[#DD6D47]/30 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto">
        {/* ===== GRID ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
          {/* ===== BRAND ===== */}
          <div className="text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#DD6D47] to-[#f3b19c] bg-clip-text text-transparent">
              Shri Swami Samarth
            </h2>

            <p className="text-xs sm:text-sm text-gray-400 mt-1">
              Social Welfare Foundation
            </p>

            <p className="mt-3 sm:mt-4 text-gray-400 text-xs sm:text-sm leading-relaxed max-w-sm mx-auto sm:mx-0">
              Providing a safe, loving, and respectful environment where every
              elder lives with dignity, care, and happiness.
            </p>

            {/* ===== SOCIAL ICONS ===== */}
            <div className="flex justify-center sm:justify-start gap-4 mt-6">
              {/* Facebook */}
              <a
                href="https://www.facebook.com/share/1HbEfUDDFu/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#DD6D47] hover:scale-110 hover:shadow-lg transition duration-300"
              >
                <Facebook size={16} />
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/seemam.kashikar/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-[#DD6D47] hover:scale-110 hover:shadow-lg transition duration-300"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* ===== QUICK LINKS ===== */}
          <div className="text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
              <li>
                <Link to="/" className="hover:text-[#DD6D47] transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#DD6D47] transition">
                  About
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#DD6D47] transition">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#DD6D47] transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* ===== SERVICES ===== */}
          <div className="text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">
              Our Services
            </h3>

            <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
              <li className="hover:text-[#DD6D47] transition cursor-default">
                Health Care
              </li>
              <li className="hover:text-[#DD6D47] transition cursor-default">
                Resident Care
              </li>
              <li className="hover:text-[#DD6D47] transition cursor-default">
                Nursing Care
              </li>
              <li className="hover:text-[#DD6D47] transition cursor-default">
                Quality Support
              </li>
            </ul>
          </div>

          {/* ===== CONTACT ===== */}
          <div className="text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">
              Contact Us
            </h3>

            <div className="space-y-3 text-xs sm:text-sm text-gray-400">
              <div className="flex items-center justify-center sm:justify-start gap-3">
                <MapPin size={16} className="text-[#DD6D47]" />
                Shree Swami Samarth Old age home Bibwewadi back side of Bakula Hall pune
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-3">
                <Phone size={16} className="text-[#DD6D47]" />
                +91 90229 74911
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-3">
                <Mail size={16} className="text-[#DD6D47]" />
                seemakashikar12@gmail.com
              </div>
            </div>
          </div>
        </div>

        {/* ===== BOTTOM ===== */}
        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 text-center gap-2">
          <p>© 2026 Shri Swami Samarth Vruddhashram. All rights reserved.</p>

          <p className="text-gray-400">
            Designed & Developed by{" "}
            <span className="text-[#DD6D47] font-medium hover:underline cursor-pointer">
              Arraylogic Softwares Pvt. Ltd.
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
