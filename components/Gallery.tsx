"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80",
    alt: "Grande salle de réception",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=700&q=80",
    alt: "Dîner gastronomique",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=700&q=80",
    alt: "Mariage au Moulin Gazay",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80",
    alt: "Terrasse aux glycines",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=700&q=80",
    alt: "Séminaire d'entreprise",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1603457616812-2ab4f9a4dc55?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Domaine extérieur",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=700&q=80",
    alt: "Brunch festif",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=700&q=80",
    alt: "Fête en famille",
    span: "",
  },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <>
      <section id="galerie" className="py-24 lg:py-32 bg-[#f0e8d5]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="text-center mb-14"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#c9a96e]" />
              <span className="text-[#c9a96e] text-xs tracking-[0.45em] uppercase">
                Galerie
              </span>
              <span className="h-px w-8 bg-[#c9a96e]" />
            </div>
            <h2 className="font-playfair text-4xl sm:text-5xl text-[#1a1208]">
              L&apos;atmosphère du{" "}
              <span className="italic text-[#c9a96e]">Domaine</span>
            </h2>
          </motion.div>

          {/* Masonry grid */}
          <div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[200px]"
          >
            {photos.map((photo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.07, duration: 0.6 }}
                className={`relative overflow-hidden group cursor-pointer rounded-sm ${photo.span} ${
                  i === 0 ? "col-span-1 md:col-span-1" : ""
                }`}
                onClick={() => setLightbox(photo.src)}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#1a1208]/0 group-hover:bg-[#1a1208]/50 transition-all duration-400 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                    <div className="w-10 h-10 border border-[#c9a96e] rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-[#c9a96e] text-lg">+</span>
                    </div>
                    <p className="text-white text-xs tracking-wider">{photo.alt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <motion.div
          className="fixed inset-0 z-[150] bg-[#1a1208]/95 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setLightbox(null)}
        >
          <motion.img
            src={lightbox}
            alt=""
            className="max-w-full max-h-full object-contain rounded-sm shadow-2xl"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute top-5 right-6 text-[#c9a96e] text-3xl hover:text-white transition-colors"
            onClick={() => setLightbox(null)}
          >
            ×
          </button>
        </motion.div>
      )}
    </>
  );
}
