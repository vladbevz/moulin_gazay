"use client";

import { motion } from "framer-motion";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1920&q=80')`,
        }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a1208]/70 via-[#1a1208]/50 to-[#1a1208]/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#1a1208]/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <span className="h-px w-10 bg-[#c9a96e]" />
          <span className="text-[#c9a96e] text-xs tracking-[0.45em] uppercase">
            Restaurant Événementiel · Nîmes
          </span>
          <span className="h-px w-10 bg-[#c9a96e]" />
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-playfair text-white text-5xl sm:text-7xl md:text-8xl leading-[1.05] mb-4"
        >
          Moulin
          <br />
          <span className="italic text-[#c9a96e]">Gazay</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="text-[#e8d5a8]/80 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-10"
        >
          Un cadre de verdure exceptionnel bâti sur les vestiges d&apos;un
          moulin du XIXème siècle, au cœur de la Provence gardoise.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollTo("#domaine")}
            className="px-8 py-3.5 bg-[#c9a96e] text-[#1a1208] font-semibold text-sm tracking-widest uppercase hover:bg-[#a07840] transition-all duration-300 min-w-[200px] rounded-sm"
          >
            Découvrir
          </button>
          <button
            onClick={() => scrollTo("#contact")}
            className="px-8 py-3.5 border border-white/60 text-white text-sm tracking-widest uppercase hover:border-[#c9a96e] hover:text-[#c9a96e] transition-all duration-300 min-w-[200px] rounded-sm"
          >
            Nous Contacter
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
      >
        <span className="text-[#7a6a55] text-[0.6rem] tracking-[0.4em] uppercase">
          Découvrir
        </span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-[#c9a96e] to-transparent"
          animate={{ scaleY: [1, 0.5, 1], opacity: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Corner decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#faf7f0] to-transparent" />
    </section>
  );
}
