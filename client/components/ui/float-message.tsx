"use client";

import { FaWhatsapp } from "react-icons/fa";
import { ModeToggle } from "@/components/theme-toogle";

export default function FloatingActions() {
  return (
    <>
      <div className="fixed bottom-20 right-6 z-50 flex flex-col items-center gap-4">
        {/* WhatsApp */}
        <a
          href="https://wa.me/919337704495?text=Hello%20Teckat%2C%20I%20want%20to%20discuss%20a%20project"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex h-16 w-16 animate-float items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-green-600"
        >
          {/* Pulse Ring */}
          <span className="absolute inset-0 rounded-full bg-green-500 opacity-40 animate-ping-slow"></span>

          <FaWhatsapp size={28} className="relative z-10" />
        </a>

        {/* Theme Toggle */}
        <div className="flex h-14 w-14 items-center justify-center rounded-md bg-[#2d2d2d] shadow-lg transition hover:scale-105">
          <ModeToggle />
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-float {
          animation: float 2.5s ease-in-out infinite;
        }

        @keyframes pingSlow {
          0% {
            transform: scale(1);
            opacity: 0.45;
          }
          70% {
            transform: scale(1.5);
            opacity: 0;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }

        .animate-ping-slow {
          animation: pingSlow 2.5s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
      `}</style>
    </>
  );
}
