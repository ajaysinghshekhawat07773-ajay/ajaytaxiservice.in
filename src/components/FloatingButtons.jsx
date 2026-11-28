// components/FloatingButtons.jsx
import { useState, useEffect } from "react";
import { Phone, MessageSquare, ArrowUp } from "lucide-react";

const FloatingButtons = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const phoneNumber = "+917878329410";

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const whatsappUrl = `https://wa.me/917878329410?text=${encodeURIComponent(
    "Hi Ajay Taxi Service, I want to book an Ajay Taxi cab for my trip. Please share options and availability."
  )}`;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9990] flex flex-col gap-3.5 select-none items-center">
      {/* 1. Phone Button (Blue) */}
      <a
        href={`tel:${phoneNumber}`}
        className="w-12 h-12 rounded-full bg-blue-600 text-white shadow-xl hover:shadow-2xl hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center cursor-pointer border border-blue-500"
        title="Call Ajay Taxi Support"
        aria-label="Call Ajay Taxi Support"
      >
        <Phone className="w-5.5 h-5.5" />
      </a>

      {/* 2. WhatsApp Button (Green) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-emerald-500 text-white shadow-xl hover:shadow-2xl hover:bg-emerald-600 active:scale-95 transition-all flex items-center justify-center cursor-pointer border border-emerald-400"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-5.5 h-5.5" />
      </a>

      {/* 3. Back to Top Button (Red) */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="w-12 h-12 rounded-full bg-rose-600 text-white shadow-xl hover:shadow-2xl hover:bg-rose-700 active:scale-95 transition-all flex items-center justify-center cursor-pointer animate-fade-in border border-rose-500"
          title="Scroll to Top"
          aria-label="Scroll to Top"
        >
          <ArrowUp className="w-5.5 h-5.5" />
        </button>
      )}
    </div>
  );
};

export default FloatingButtons;
