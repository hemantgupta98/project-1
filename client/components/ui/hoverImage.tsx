"use client";

import { AnimatePresence, motion } from "framer-motion";

interface HoverButtonProps {
  text: string;
  onClick?: () => void;
  className?: string;

  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export default function HoverButton({
  text,
  onClick,
  className = "",
  onMouseEnter,
  onMouseLeave,
}: HoverButtonProps) {
  return (
    <motion.button
      initial="rest"
      whileHover="hover"
      animate="rest"
      type="button"
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`relative h-14 min-w-[260px] overflow-hidden border border-emerald-500 bg-emerald-500 px-8 py-3 cursor-pointer ${className}`}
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
              className="absolute inset-0 flex items-center justify-center text-sm font-semibold uppercase tracking-wider text-black"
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
              className="absolute inset-0 flex items-center justify-center text-sm font-semibold uppercase tracking-wider text-white"
            >
              {text}
            </motion.span>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.button>
  );
}
