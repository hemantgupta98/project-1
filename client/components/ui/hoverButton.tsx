"use client";

import { AnimatePresence, motion } from "framer-motion";

interface HoverButtonProps {
  text: string;
  onClick?: () => void;
  className?: string;
}

export default function HoverButton({
  text,
  onClick,
  className = "",
}: HoverButtonProps) {
  return (
    <motion.button
      initial="rest"
      whileHover="hover"
      animate="rest"
      onClick={onClick}
      type="submit"
      className={`relative h-14 min-w-65 overflow-hidden  bg-emerald-500 border border-emerald-500 px-8 py-3 cursor-pointer ${className}`}
    >
      {/* Background */}
      <motion.div
        variants={{
          rest: { y: "100%" },
          hover: { y: 0 },
        }}
        transition={{
          duration: 0.4,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="absolute inset-0 bg-black"
      />

      {/* Text */}
      <div className="relative z-10 h-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            variants={{
              rest: {},
              hover: {},
            }}
            className="relative h-full"
          >
            {/* Default Text */}
            <motion.span
              variants={{
                rest: { y: 0 },
                hover: { y: "-100%" },
              }}
              transition={{
                duration: 0.35,
                ease: [0.76, 0, 0.24, 1],
              }}
              className="absolute inset-0 flex items-center justify-center text-black uppercase tracking-wider text-sm font-semibold"
            >
              {text}
            </motion.span>

            {/* Hover Text */}
            <motion.span
              variants={{
                rest: { y: "100%" },
                hover: { y: 0 },
              }}
              transition={{
                duration: 0.35,
                ease: [0.76, 0, 0.24, 1],
              }}
              className="absolute inset-0 flex items-center justify-center text-white uppercase tracking-wider text-sm font-semibold"
            >
              {text}
            </motion.span>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.button>
  );
}
