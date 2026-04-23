"use client";

import { motion } from "framer-motion";

const spaces = [
  {
    id: 1,
    name: "Grande Salle Vénitienne",
    capacity: "Jusqu'à 180 personnes",
    icon: "✦",
    description:
      "Un espace grandiose aux accents vénitiens, idéal pour vos grandes réceptions, mariages fastueux et galas d'entreprise. Lumière naturelle, décor raffiné et scène disponible.",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Salle Enchantée",
    capacity: "Jusqu'à 80 personnes",
    icon: "✦",
    description:
      "Une salle intimiste et féérique, baignée de lumière tamisée. Parfaite pour vos célébrations en famille, anniversaires et dîners de gala dans une atmosphère unique.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Salon Privé",
    capacity: "Jusqu'à 50 personnes",
    icon: "✦",
    description:
      "Notre espace le plus intimiste, idéal pour les réunions d'affaires, les dîners privés, les séminaires restreints et les célébrations exclusives entre proches.",
    image:
      "https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Terrasse aux Glycines",
    capacity: "200 m² • Couverte",
    icon: "✦",
    description:
      "Sous le voile d'une glycine bicentenaire, notre terrasse ombragée offre une atmosphère unique en plein air. Le lieu idéal pour vos cocktails, apéritifs et réceptions estivales.",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Spaces() {
  return (
    <section id="espaces" className="py-24 lg:py-32 bg-[#1a1208]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#c9a96e]" />
            <span className="text-[#c9a96e] text-xs tracking-[0.45em] uppercase">
              Nos Espaces
            </span>
            <span className="h-px w-8 bg-[#c9a96e]" />
          </div>
          <h2 className="font-playfair text-4xl sm:text-5xl text-white">
            Des cadres{" "}
            <span className="italic text-[#c9a96e]">d&apos;exception</span>
          </h2>
          <p className="text-[#7a6a55] mt-4 max-w-xl mx-auto leading-relaxed">
            Trois salles modulables et une terrasse couverte, pour accueillir
            de 10 à 200 convives dans un cadre de verdure incomparable.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {spaces.map((space, i) => (
            <motion.div
              key={space.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="group relative overflow-hidden rounded-sm cursor-default"
            >
              {/* Image */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={space.image}
                  alt={space.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  style={{ transitionTimingFunction: "cubic-bezier(0.25,0.46,0.45,0.94)" }}
                  loading="lazy"
                />
                {/* Base overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1208]/90 via-[#1a1208]/30 to-transparent" />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#1a1208]/70 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  {/* Always visible */}
                  <div className="mb-0 group-hover:mb-4 transition-all duration-300">
                    <p className="text-[#c9a96e] text-[0.7rem] tracking-widest uppercase mb-2">
                      {space.capacity}
                    </p>
                    <h3 className="font-playfair text-white text-xl leading-tight">
                      {space.name}
                    </h3>
                  </div>

                  {/* Revealed on hover */}
                  <motion.div
                    className="overflow-hidden"
                    initial={false}
                  >
                    <p className="text-[#e8d5a8]/80 text-sm leading-relaxed opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                      {space.description}
                    </p>
                    <button
                      className="mt-4 text-[#c9a96e] text-xs tracking-widest uppercase flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-150 hover:gap-3"
                      onClick={() =>
                        document
                          .querySelector("#contact")
                          ?.scrollIntoView({ behavior: "smooth" })
                      }
                    >
                      Réserver cet espace
                      <span>→</span>
                    </button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-14"
        >
          <button
            onClick={() =>
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-10 py-4 border border-[#c9a96e] text-[#c9a96e] text-sm tracking-widest uppercase hover:bg-[#c9a96e] hover:text-[#1a1208] transition-all duration-300 rounded-sm"
          >
            Demander une visite
          </button>
        </motion.div>
      </div>
    </section>
  );
}
