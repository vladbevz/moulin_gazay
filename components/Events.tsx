"use client";

import { motion } from "framer-motion";

const events = [
  {
    id: "mariages",
    tag: "Célébration",
    title: "Mariages",
    subtitle: "Le jour le plus beau de votre vie",
    description:
      "Laissez-nous transformer votre jour J en un souvenir éternel. Notre équipe dévouée orchestre chaque détail pour créer la célébration de vos rêves — de la décoration florale à la gastronomie, en passant par la mise en scène lumière et le service aux tables.",
    features: [
      "Jusqu'à 180 convives",
      "Cuisine gastronomique française",
      "Terrasse aux glycines",
      "Accompagnement personnalisé",
    ],
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
    reverse: false,
  },
  {
    id: "famille",
    tag: "Fête privée",
    title: "Fêtes & Anniversaires",
    subtitle: "Des moments de vie inoubliables",
    description:
      "Baptêmes, anniversaires, communions, retrouvailles familiales — chaque occasion mérite un cadre d'exception. Dans nos salles modulables, nous créons l'ambiance parfaite pour vos célébrations privées, avec une attention particulière portée à chaque détail.",
    features: [
      "Espaces pour 10 à 200 personnes",
      "Buffets & repas servis à table",
      "Décoration sur mesure",
      "Animation & musique",
    ],
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
    reverse: true,
  },
  {
    id: "seminaires",
    tag: "Professionnel",
    title: "Séminaires & Cocktails",
    subtitle: "Productivité et prestige",
    description:
      "Des espaces modulables et équipés pour vos événements professionnels, alliant productivité et prestige. Séminaires, conférences, cocktails d'entreprise, team buildings — nous mettons notre savoir-faire au service de votre image.",
    features: [
      "Équipements audiovisuels",
      "Wi-Fi haut débit",
      "Pauses café & déjeuners",
      "Parking privatif",
    ],
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
    reverse: false,
  },
  {
    id: "brunchs",
    tag: "Gastronomie",
    title: "Brunchs & Repas d'Affaires",
    subtitle: "La gastronomie française à l'honneur",
    description:
      "Savourez notre cuisine gastronomique française dans un cadre verdoyant. Brunchs dominicaux, déjeuners d'affaires, dîners de gala — notre chef sublime les produits locaux du Gard pour vous offrir des moments de table inoubliables.",
    features: [
      "Carte gastronomique française",
      "Produits locaux & de saison",
      "Terrasse ombragée",
      "Cave de vins sélectionnés",
    ],
    image:
      "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=1200&q=80",
    reverse: true,
  },
];

export default function Events() {
  return (
    <section id="evenements" className="py-24 lg:py-32 bg-[#faf7f0]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#c9a96e]" />
            <span className="text-[#c9a96e] text-xs tracking-[0.45em] uppercase">
              Vos Événements
            </span>
            <span className="h-px w-8 bg-[#c9a96e]" />
          </div>
          <h2 className="font-playfair text-4xl sm:text-5xl text-[#1a1208]">
            Chaque occasion{" "}
            <span className="italic text-[#c9a96e]">mérite l&apos;exception</span>
          </h2>
        </motion.div>

        {/* Event blocks */}
        <div className="space-y-24 lg:space-y-32">
          {events.map((ev, i) => (
            <motion.div
              key={ev.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                ev.reverse ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-sm aspect-video lg:aspect-[4/3] group">
                <img
                  src={ev.image}
                  alt={ev.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1208]/30 to-transparent" />
                {/* Tag overlay */}
                <div className="absolute top-5 left-5">
                  <span className="px-3 py-1.5 bg-[#c9a96e] text-[#1a1208] text-xs tracking-widest uppercase font-semibold">
                    {ev.tag}
                  </span>
                </div>
              </div>

              {/* Text */}
              <div className="py-4">
                <p className="text-[#c9a96e] text-xs tracking-[0.45em] uppercase mb-3">
                  {ev.tag}
                </p>
                <h3 className="font-playfair text-3xl sm:text-4xl text-[#1a1208] mb-2">
                  {ev.title}
                </h3>
                <p className="font-playfair italic text-[#7a6a55] text-lg mb-5">
                  {ev.subtitle}
                </p>
                <div className="h-px w-12 bg-[#c9a96e] mb-5" />
                <p className="text-[#7a6a55] leading-relaxed mb-8">
                  {ev.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-8">
                  {ev.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-[#3a2e20]">
                      <span className="w-1 h-1 rounded-full bg-[#c9a96e] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() =>
                    document
                      .querySelector("#contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#1a1208] text-[#c9a96e] text-xs tracking-widest uppercase hover:bg-[#c9a96e] hover:text-[#1a1208] transition-all duration-300 rounded-sm"
                >
                  Organiser mon événement
                  <span className="text-base">→</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
