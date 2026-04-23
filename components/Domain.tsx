"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "XIXe", label: "Siècle", sub: "Héritage historique" },
  { value: "200", label: "Ans", sub: "Glycine bicentenaire" },
  { value: "200", label: "Convives", sub: "Capacité maximale" },
];

export default function Domain() {
  return (
    <section id="domaine" className="py-24 lg:py-32 bg-[#faf7f0] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-sm aspect-[4/5] lg:aspect-[3/4]">
              <img
                src="https://images.unsplash.com/photo-1723976794977-1ab519737214?q=80&w=436&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Le Domaine du Moulin Gazay"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1208]/40 to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-6 -right-6 bg-[#c9a96e] text-[#1a1208] p-6 shadow-xl hidden md:block"
            >
              <p className="font-playfair text-4xl font-bold leading-none">3</p>
              <p className="text-xs tracking-wider uppercase mt-1 font-semibold">
                Salles &<br />terrasse
              </p>
            </motion.div>

            {/* Decorative frame */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border border-[#c9a96e]/30 hidden md:block" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Label */}
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-8 bg-[#c9a96e]" />
              <span className="text-[#c9a96e] text-xs tracking-[0.45em] uppercase">
                Notre Histoire
              </span>
            </div>

            <h2 className="font-playfair text-4xl sm:text-5xl text-[#1a1208] leading-tight mb-6">
              Un lieu d&apos;exception
              <br />
              <span className="italic text-[#c9a96e]">au cœur de Nîmes</span>
            </h2>

            <div className="space-y-4 text-[#7a6a55] leading-relaxed">
              <p>
                Bâti sur les vestiges d&apos;un ancien moulin du XIXème siècle,
                le Domaine du Moulin Gazay vous invite dans un cadre de verdure
                exceptionnel à apprécier les délices de notre cuisine
                gastronomique française.
              </p>
              <p>
                Ce lieu féérique, empreint d&apos;authenticité et de charme,
                vous fera partager des moments inoubliables — que ce soit pour
                un mariage, une fête familiale, un séminaire d&apos;entreprise
                ou un simple brunch entre amis.
              </p>
              <p>
                Idéalement situé à 2 km de la sortie autoroutière Nîmes-Centre
                (A54), à 5 minutes de l&apos;aéroport de Nîmes-Garons et à
                3 km de la gare SNCF, notre domaine est aisément accessible
                pour tous vos invités.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-10 grid grid-cols-3 gap-4 pt-8 border-t border-[#e8d5a8]">
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.12, duration: 0.5 }}
                  className="text-center"
                >
                  <p className="font-playfair text-3xl text-[#c9a96e] font-bold leading-none">
                    {s.value}
                  </p>
                  <p className="font-playfair text-sm text-[#1a1208] mt-0.5">
                    {s.label}
                  </p>
                  <p className="text-[#7a6a55] text-[0.65rem] tracking-wide mt-1">
                    {s.sub}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
