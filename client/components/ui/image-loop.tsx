"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";

const logos = [
  "/client-image-1.webp",
  "/client-image-2.webp",
  "/client-image-3.webp",
  "/client-image-4.webp",
  "/client-image-5.webp",
];

export default function LogoSlider() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (!sliderRef.current) return;

    tweenRef.current = gsap.to(sliderRef.current, {
      xPercent: -50,
      duration: 8,
      ease: "none",
      repeat: -1,
    });

    return () => {
      tweenRef.current?.kill();
    };
  }, []);

  const handleMouseEnter = () => {
    tweenRef.current?.pause();
  };

  const handleMouseLeave = () => {
    tweenRef.current?.resume();
  };

  return (
    <div
      className="w-full overflow-hidden py-10 bg-[#eef0f5] transition-colors duration-300 dark:bg-[#0d1117]"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div ref={sliderRef} className="flex w-max gap-6">
        {[...logos, ...logos].map((logo, index) => (
          <div
            key={index}
            className="shrink-0 w-55 h-25 border border-gray-200 bg-[#f4f5f7]  transition-colors duration-300 dark:bg-[#0d1117] flex items-center justify-center"
          >
            <Image
              src={logo}
              alt={`logo-${index}`}
              width={180}
              height={60}
              className="
              max-h-12
              object-contain
               grayscale
               opacity-70
               brightness-75
               contrast-70
               transition-all
               duration-300 "
            />
          </div>
        ))}
      </div>
    </div>
  );
}
