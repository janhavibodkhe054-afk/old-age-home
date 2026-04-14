import React from "react";
import { Phone } from "lucide-react";

const FloatingButtons = () => {
  const phoneNumber = "919022974911";

  const whatsappLink = `https://wa.me/${phoneNumber}`;
  const callLink = `tel:+919022974911`;

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">

      {/* WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 shadow-lg hover:scale-110 transition duration-300"
      >
        <img
          src="https://cdn-icons-png.flaticon.com/512/733/733585.png"
          alt="whatsapp"
          className="w-7 h-7"
        />
      </a>

      {/* Call Button */}
      <a
        href={callLink}
        className="flex items-center justify-center w-14 h-14 rounded-full bg-[#DD6D47] hover:bg-[#b94e2f] shadow-lg hover:scale-110 transition duration-300"
      >
        <Phone className="text-white" size={22} />
      </a>

    </div>
  );
};

export default FloatingButtons;