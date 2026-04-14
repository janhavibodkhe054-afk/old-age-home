import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header className="w-full fixed top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-[#f1d2c7] shadow-sm">
        <nav className="w-full px-4 sm:px-6 md:px-12 lg:px-20 xl:px-28 py-4 flex items-center justify-between">
          {/* ===== LOGO ===== */}
          <div className="flex items-center gap-3 cursor-pointer group">
            {/* Logo Image */}
            <img
              src="/logo.jpeg" // 👉 replace with your logo path
              alt="Logo"
              className="w-20 h-20 md:w-20 md:h-20 object-contain  group-hover:scale-105 transition duration-300"
            />

            {/* Logo Text */}
            <div className="flex flex-col leading-tight">
              <span className="text-lg md:text-2xl font-bold bg-gradient-to-r from-[#DD6D47] to-[#c45734] bg-clip-text text-transparent tracking-wide">
                Shri Swami Samarth
              </span>
              <span className="text-xs md:text-sm text-gray-700 tracking-wider group-hover:text-[#DD6D47] transition">
                social welfare foundation
              </span>
            </div>
          </div>
          {/* ===== DESKTOP MENU ===== */}
          <ul className="hidden md:flex items-center gap-10">
            {navLinks.map((link, index) => (
              <li key={index} className="relative group">
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `text-sm font-semibold tracking-wide transition duration-300 ${
                      isActive
                        ? "text-[#DD6D47]"
                        : "text-gray-700 hover:text-[#DD6D47]"
                    }`
                  }
                >
                  {link.name}
                </NavLink>

                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-[#DD6D47] to-[#b94e2f] transition-all duration-300 group-hover:w-full"></span>
              </li>
            ))}
          </ul>

          {/* ===== DONATE BUTTON ===== */}
          <button
            onClick={() => setShowForm(true)}
            className="hidden md:block px-6 py-2 text-sm font-semibold text-white rounded-full bg-[#DD6D47] shadow-md hover:shadow-lg hover:shadow-[#DD6D47]/30 transition-all duration-300 hover:scale-105"
          >
            Donate
          </button>

          {/* ===== MOBILE TOGGLE ===== */}
          <button
            className="md:hidden text-gray-800"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>

        {/* ===== MOBILE MENU ===== */}
        <div
          className={`md:hidden transition-all duration-500 ${
            open
              ? "max-h-[500px] opacity-100 py-6"
              : "max-h-0 opacity-0 overflow-hidden"
          } bg-white/95 backdrop-blur-xl px-6 border-t border-[#f1d2c7]`}
        >
          <div className="flex flex-col gap-5">
            {navLinks.map((link, index) => (
              <NavLink
                key={index}
                to={link.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `text-base font-semibold ${
                    isActive
                      ? "text-[#DD6D47]"
                      : "text-gray-700 hover:text-[#DD6D47]"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <button
              onClick={() => setShowForm(true)}
              className="mt-4 w-full bg-[#DD6D47] text-white py-2 rounded-full font-semibold shadow-md hover:scale-105 transition"
            >
              Donate
            </button>
          </div>
        </div>
      </header>

      {/* ===== DONATION MODAL ===== */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 relative animate-scaleIn">
            {/* CLOSE */}
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-[#DD6D47]"
            >
              ✕
            </button>

            {/* TITLE */}
            <h2 className="text-2xl font-bold text-gray-900 text-center">
              Donate Now
            </h2>
            <p className="text-sm text-gray-500 text-center mt-1">
              Support our mission ❤️
            </p>

            {/* FORM */}
            <form
              onSubmit={(e) => {
                e.preventDefault();

                const name = e.target.name.value;
                const phone = e.target.phone.value;
                const amount = e.target.amount.value;

                const message = `Hello, I would like to donate.\n\nName: ${name}\nPhone: ${phone}\nAmount: ₹${amount}`;

                window.open(
                  `https://wa.me/919022974911?text=${encodeURIComponent(message)}`,
                  "_blank",
                );
              }}
              className="mt-6 space-y-4"
            >
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full px-4 py-2 rounded-lg border border-[#f1d2c7] focus:ring-2 focus:ring-[#DD6D47] outline-none"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                required
                className="w-full px-4 py-2 rounded-lg border border-[#f1d2c7] focus:ring-2 focus:ring-[#DD6D47] outline-none"
              />

              <input
                type="number"
                name="amount"
                placeholder="Donation Amount (₹)"
                required
                className="w-full px-4 py-2 rounded-lg border border-[#f1d2c7] focus:ring-2 focus:ring-[#DD6D47] outline-none"
              />

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#DD6D47] to-[#b94e2f] text-white py-2 rounded-full font-semibold shadow-md hover:scale-105 transition"
              >
                Donate via WhatsApp
              </button>
            </form>
          </div>

          {/* ANIMATION */}
          <style>
            {`
              @keyframes scaleIn {
                from {
                  opacity: 0;
                  transform: scale(0.8);
                }
                to {
                  opacity: 1;
                  transform: scale(1);
                }
              }
              .animate-scaleIn {
                animation: scaleIn 0.3s ease;
              }
            `}
          </style>
        </div>
      )}
    </>
  );
}
