import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Phone, Mail, MapPin, Send } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const phoneNumber = "919022974911"; // 👉 your WhatsApp number

    const text = `Hello, I want to connect.

Name: ${form.name}
Phone: ${form.phone}
Message: ${form.message}`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      text,
    )}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <div className="w-full">
      {/* ================= HERO ================= */}
      <section className="relative h-[220px] md:h-[260px] flex items-center justify-center text-white">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/contacts.jpg')",
          }}
        ></div>

        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-[#DD6D47]/70"></div>

        <h1 className="relative z-10 text-3xl md:text-4xl font-bold">
          Contact Us
        </h1>
      </section>

      {/* ================= MAIN SECTION ================= */}
      <section className="bg-[#fff8f5] py-20 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14">
          {/* ===== LEFT: CONTACT INFO ===== */}
          <div data-aos="fade-right">
            <h2 className="text-3xl font-bold text-gray-900">Get in Touch</h2>

            <p className="mt-4 text-gray-600">
              We are here to support you. Reach out to us for any inquiries,
              visits, or support for elderly care.
            </p>

            <div className="mt-10 space-y-6">
              {/* Phone */}
              <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition">
                <div className="p-3 bg-[#DD6D47]/10 text-[#DD6D47] rounded-full">
                  <Phone />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="font-semibold text-gray-800">+91 9022974911</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition">
                <div className="p-3 bg-[#DD6D47]/10 text-[#DD6D47] rounded-full">
                  <Mail />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-semibold text-gray-800">
                    seemakashikar12@gmail.com
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition">
                <div className="p-3 bg-[#DD6D47]/10 text-[#DD6D47] rounded-full">
                  <MapPin />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Address</p>
                  <p className="font-semibold text-gray-800">
                    Shree Swami Samarth Old age home Bibwewadi back side of
                    Bakula Hall pune
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ===== RIGHT: FORM ===== */}
          <div
            data-aos="fade-left"
            className="bg-white p-8 rounded-3xl shadow-xl border border-[#f1d2c7]"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-6">
              Send Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#DD6D47]"
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                required
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#DD6D47]"
              />

              <textarea
                name="message"
                rows="4"
                placeholder="Your Message"
                required
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-[#DD6D47]"
              ></textarea>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#DD6D47] to-[#b94e2f] text-white py-3 rounded-full font-semibold hover:scale-105 transition"
              >
                Send via WhatsApp <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ================= MAP ================= */}
      <section className="relative w-full h-[350px] sm:h-[400px] md:h-[420px] rounded-3xl overflow-hidden shadow-xl">
        {/* ===== GOOGLE MAP (EMBED VERSION) ===== */}
        <iframe
          title="map"
          src="https://www.google.com/maps?q=18.4710,73.8688&z=17&output=embed"
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>

        {/* ===== GRADIENT OVERLAY (BETTER VISIBILITY) ===== */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

        {/* ===== INFO CARD ===== */}
        <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 sm:left-6 sm:translate-x-0 bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-2xl shadow-lg max-w-xs sm:max-w-sm text-center sm:text-left">
          <h3 className="text-base sm:text-lg font-semibold text-gray-900">
            Shri Swami Samarth Vruddhashram
          </h3>

          <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
            Shree Swami Samarth Old age home Bibwewadi back side of Bakula Hall pune
          </p>

          {/* Directions Button */}
          <a
            href="https://www.google.com/maps?q=18.4710,73.8688&z=17&output=embed"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 sm:mt-4 bg-[#DD6D47] text-white px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium hover:scale-105 transition"
          >
            Get Directions →
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;
