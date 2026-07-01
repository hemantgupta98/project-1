"use client";

import React, { useEffect, useMemo, useRef, ReactNode, RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: ReactNode;
  scrollContainerRef?: RefObject<HTMLElement | null>;
  enableBlur?: boolean;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;
  containerClassName?: string;
  textClassName?: string;

  // Animation range
  start?: string;
  end?: string;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  scrollContainerRef,
  enableBlur = true,
  baseOpacity = 0.2,
  baseRotation = 0,
  blurStrength = 10,
  containerClassName = "",
  textClassName = "",

  start = "top 100%",

  end = "bottom 15%",
}) => {
  const containerRef = useRef<HTMLHeadingElement>(null);

  const splitText = useMemo(() => {
    const text = typeof children === "string" ? children : "";

    return text.split(/(\s+)/).map((word, index) => {
      if (/^\s+$/.test(word)) return word;

      return (
        <span
          key={index}
          className="word inline-block will-change-[filter,opacity,transform]"
        >
          {word}
        </span>
      );
    });
  }, [children]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll<HTMLElement>(".word");

      const trigger = {
        trigger: el,
        scroller: scrollContainerRef?.current || undefined,
        start,
        end,
        scrub: 1, // smoother scrolling
      };

      gsap.fromTo(
        el,
        {
          rotate: baseRotation,
          transformOrigin: "0% 20%",
        },
        {
          rotate: 0,
          ease: "none",
          scrollTrigger: trigger,
        },
      );

      gsap.fromTo(
        words,
        {
          opacity: baseOpacity,
        },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: trigger,
        },
      );

      if (enableBlur) {
        gsap.fromTo(
          words,
          {
            filter: `blur(${blurStrength}px)`,
          },
          {
            filter: "blur(0px)",
            stagger: 0.08,
            ease: "none",
            scrollTrigger: trigger,
          },
        );
      }

      ScrollTrigger.refresh();
    }, containerRef);

    return () => ctx.revert();
  }, [
    start,
    end,
    scrollContainerRef,
    enableBlur,
    baseOpacity,
    baseRotation,
    blurStrength,
  ]);

  return (
    <h2 ref={containerRef} className={`my-5 ${containerClassName}`}>
      <p
        className={`text-[clamp(0.9rem,1.5vw,1.5rem)] font-semibold leading-normal ${textClassName}`}
      >
        {splitText}
      </p>
    </h2>
  );
};

export default ScrollReveal;
