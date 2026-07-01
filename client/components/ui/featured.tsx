"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";

interface FeatureCardProps {
  title: string;
  description: string;
  lightIcon: string; // Black icon (used on white bg)
  darkIcon: string; // White icon (used on black bg)
  className?: string;
}

export default function FeatureCard({
  title,
  description,
  lightIcon,
  darkIcon,
  className = "",
}: FeatureCardProps) {
  const { resolvedTheme } = useTheme();

  const isDark = resolvedTheme === "dark";

  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      animate="rest"
      className={`group relative overflow-hidden min-h-105 cursor-pointer border border-[#d9d9d9] p-8 md:p-10 ${className}`}
    >
      {/* Hover Background */}
      <motion.div
        variants={{
          rest: {
            y: "100%",
          },
          hover: {
            y: 0,
          },
        }}
        transition={{
          duration: 0.45,
          ease: [0.76, 0, 0.24, 1],
        }}
        className={`absolute inset-0 ${isDark ? "bg-white" : "bg-black"}`}
      />

      <div className="relative z-10">
        {/* ICON */}
        <div className="relative mb-10 h-10 w-10">
          {/* Default Icon */}
          <motion.div
            variants={{
              rest: { opacity: 1 },
              hover: { opacity: 0 },
            }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0"
          >
            <Image
              src={isDark ? darkIcon : lightIcon}
              alt={title}
              width={40}
              height={40}
            />
          </motion.div>

          {/* Hover Icon */}
          <motion.div
            variants={{
              rest: { opacity: 0 },
              hover: { opacity: 1 },
            }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0"
          >
            <Image
              src={isDark ? lightIcon : darkIcon}
              alt={title}
              width={40}
              height={40}
            />
          </motion.div>
        </div>

        {/* TITLE */}
        <div className="relative mb-6 overflow-hidden h-22.5">
          {/* Default Title */}
          <motion.h3
            variants={{
              rest: { y: 0 },
              hover: { y: "-100%" },
            }}
            transition={{
              duration: 0.4,
              ease: [0.76, 0, 0.24, 1],
            }}
            className={`absolute inset-0 text-3xl md:text-[40px] font-light leading-[1.1] ${
              isDark ? "text-white" : "text-black"
            }`}
          >
            {title}
          </motion.h3>

          {/* Hover Title */}
          <motion.h3
            variants={{
              rest: { y: "100%" },
              hover: { y: 0 },
            }}
            transition={{
              duration: 0.4,
              ease: [0.76, 0, 0.24, 1],
            }}
            className={`absolute inset-0 text-3xl md:text-[40px] font-light leading-[1.1] ${
              isDark ? "text-black" : "text-white"
            }`}
          >
            {title}
          </motion.h3>
        </div>

        {/* DESCRIPTION */}
        <div className="relative h-[120px] overflow-hidden">
          {/* Default Description */}
          <motion.p
            variants={{
              rest: {
                y: 0,
              },
              hover: {
                y: "-100%",
              },
            }}
            transition={{
              duration: 0.4,
              ease: [0.76, 0, 0.24, 1],
            }}
            className={`absolute inset-0 max-w-[320px] text-lg leading-8 ${
              isDark ? "text-gray-300" : "text-gray-500"
            }`}
          >
            {description}
          </motion.p>

          {/* Hover Description */}
          <motion.p
            variants={{
              rest: {
                y: "100%",
              },
              hover: {
                y: 0,
              },
            }}
            transition={{
              duration: 0.4,
              ease: [0.76, 0, 0.24, 1],
            }}
            className={`absolute inset-0 max-w-[320px] text-lg leading-8 ${
              isDark ? "text-gray-700" : "text-gray-100"
            }`}
          >
            {description}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}
