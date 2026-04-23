"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 3000);
    return () => clearTimeout(t);
  }, []);

  const title = "MOULIN GAZAY";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#1a1208] select-none"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.43, 0.13, 0.23, 0.96] }}
        >
          {/* Windmill SVG */}
          <motion.div
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative mb-2"
          >
            <svg width="96" height="96" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Rotating blades */}
              <g className="windmill-rotate">
                {/* Blade up */}
                <path d="M50 50 L46.5 10 Q50 2 53.5 10 L51.5 50 Z" fill="#c9a96e" />
                {/* Blade right */}
                <path d="M50 50 L90 46.5 Q98 50 90 53.5 L50 51.5 Z" fill="#c9a96e" opacity="0.8" />
                {/* Blade down */}
                <path d="M50 50 L53.5 90 Q50 98 46.5 90 L48.5 50 Z" fill="#c9a96e" opacity="0.65" />
                {/* Blade left */}
                <path d="M50 50 L10 53.5 Q2 50 10 46.5 L50 48.5 Z" fill="#c9a96e" opacity="0.5" />
              </g>
              {/* Hub outer */}
              <circle cx="50" cy="50" r="7.5" fill="#c9a96e" />
              {/* Hub inner */}
              <circle cx="50" cy="50" r="3.5" fill="#1a1208" />
            </svg>
          </motion.div>

          {/* Animated divider line */}
          <div className="relative w-16 h-px overflow-hidden my-5">
            <motion.div
              className="absolute inset-0 bg-[#c9a96e]"
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.35, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            />
          </div>

          {/* Title letter-by-letter */}
          <div className="flex items-center tracking-[0.3em]">
            {title.split("").map((char, i) => (
              <motion.span
                key={i}
                className="font-playfair text-[1.45rem] text-[#c9a96e]"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.5 + i * 0.055,
                  duration: 0.45,
                  ease: "easeOut",
                }}
              >
                {char === " " ? " " : char}
              </motion.span>
            ))}
          </div>

          {/* Subtitle */}
          <motion.p
            className="mt-2.5 text-[0.65rem] tracking-[0.55em] text-[#7a6a55] uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 1.9, duration: 0.7 }}
          >
            Nîmes · France
          </motion.p>

          {/* Bottom pulsing dot */}
          <motion.div
            className="absolute bottom-10 flex gap-1.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="w-1 h-1 rounded-full bg-[#c9a96e]"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
