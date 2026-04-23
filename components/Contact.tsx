"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const eventTypes = [
  "Mariage",
  "Anniversaire / Fête privée",
  "Baptême / Communion",
  "Séminaire / Cocktail",
  "Brunch / Repas d'affaires",
  "Autre",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    date: "",
    guests: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[#1a1208]">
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
              Contact
            </span>
            <span className="h-px w-8 bg-[#c9a96e]" />
          </div>
          <h2 className="font-playfair text-4xl sm:text-5xl text-white">
            Organisons votre{" "}
            <span className="italic text-[#c9a96e]">événement</span>
          </h2>
          <p className="text-[#7a6a55] mt-4 max-w-lg mx-auto">
            Contactez-nous pour obtenir un devis personnalisé ou planifier
            une visite de notre domaine.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-10"
          >
            {/* Address */}
            <div>
              <p className="text-[#c9a96e] text-xs tracking-[0.4em] uppercase mb-3">
                Adresse
              </p>
              <p className="font-playfair text-white text-xl leading-relaxed">
                1973 Avenue Pierre Mendès France
              </p>
              <p className="font-playfair text-white text-xl">
                30000 Nîmes, France
              </p>
            </div>

            {/* Phone */}
            <div>
              <p className="text-[#c9a96e] text-xs tracking-[0.4em] uppercase mb-3">
                Téléphone
              </p>
              <a
                href="tel:+33466842713"
                className="font-playfair text-white text-xl hover:text-[#c9a96e] transition-colors"
              >
                +33 (0)4 66 84 27 13
              </a>
            </div>

            {/* Hours */}
            <div>
              <p className="text-[#c9a96e] text-xs tracking-[0.4em] uppercase mb-3">
                Horaires
              </p>
              <div className="space-y-1 text-[#e8d5a8]/70 text-sm">
                <p>Lundi – Vendredi : 9h – 19h</p>
                <p>Samedi : 10h – 17h</p>
                <p>Dimanche : sur rendez-vous</p>
              </div>
            </div>

            {/* Access */}
            <div>
              <p className="text-[#c9a96e] text-xs tracking-[0.4em] uppercase mb-4">
                Accès
              </p>
              <div className="space-y-3">
                {[
                  { icon: "🚗", text: "2 km — Sortie A54 Nîmes-Centre" },
                  { icon: "✈️", text: "5 min — Aéroport Nîmes-Garons" },
                  { icon: "🚂", text: "3 km — Gare SNCF Nîmes" },
                  { icon: "🅿️", text: "Parking privatif gratuit" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-lg">{item.icon}</span>
                    <span className="text-[#e8d5a8]/70 text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Facebook */}
            <div className="pt-4 border-t border-[#2c1a0e]">
              <a
                href="https://www.facebook.com/moulin.gazay"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-[#7a6a55] hover:text-[#c9a96e] transition-colors text-sm"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Suivez-nous sur Facebook
              </a>
            </div>
          </motion.div>

          {/* Form column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20"
              >
                <div className="w-16 h-16 border-2 border-[#c9a96e] rounded-full flex items-center justify-center mb-6">
                  <span className="text-[#c9a96e] text-2xl">✓</span>
                </div>
                <h3 className="font-playfair text-2xl text-white mb-3">
                  Message envoyé !
                </h3>
                <p className="text-[#7a6a55] max-w-xs">
                  Merci pour votre demande. Notre équipe vous contactera dans
                  les 24 heures.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[#7a6a55] text-xs tracking-wider uppercase mb-2">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Jean Dupont"
                      className="w-full bg-[#2c1a0e] border border-[#3a2e20] text-white placeholder-[#4a3a2a] px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] transition-colors rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[#7a6a55] text-xs tracking-wider uppercase mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="jean@exemple.fr"
                      className="w-full bg-[#2c1a0e] border border-[#3a2e20] text-white placeholder-[#4a3a2a] px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] transition-colors rounded-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[#7a6a55] text-xs tracking-wider uppercase mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+33 6 00 00 00 00"
                      className="w-full bg-[#2c1a0e] border border-[#3a2e20] text-white placeholder-[#4a3a2a] px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] transition-colors rounded-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[#7a6a55] text-xs tracking-wider uppercase mb-2">
                      Type d&apos;événement *
                    </label>
                    <select
                      name="eventType"
                      value={form.eventType}
                      onChange={handleChange}
                      required
                      className="w-full bg-[#2c1a0e] border border-[#3a2e20] text-white px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] transition-colors rounded-sm appearance-none cursor-pointer"
                    >
                      <option value="" disabled className="text-[#4a3a2a]">
                        Sélectionner...
                      </option>
                      {eventTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[#7a6a55] text-xs tracking-wider uppercase mb-2">
                      Date souhaitée
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      className="w-full bg-[#2c1a0e] border border-[#3a2e20] text-white px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] transition-colors rounded-sm [color-scheme:dark]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#7a6a55] text-xs tracking-wider uppercase mb-2">
                      Nombre de convives
                    </label>
                    <input
                      type="number"
                      name="guests"
                      value={form.guests}
                      onChange={handleChange}
                      placeholder="Ex. 80"
                      min="10"
                      max="200"
                      className="w-full bg-[#2c1a0e] border border-[#3a2e20] text-white placeholder-[#4a3a2a] px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] transition-colors rounded-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#7a6a55] text-xs tracking-wider uppercase mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Décrivez votre événement, vos souhaits particuliers..."
                    className="w-full bg-[#2c1a0e] border border-[#3a2e20] text-white placeholder-[#4a3a2a] px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] transition-colors resize-none rounded-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#c9a96e] text-[#1a1208] font-semibold text-sm tracking-widest uppercase hover:bg-[#a07840] transition-all duration-300 rounded-sm"
                >
                  Envoyer ma demande
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
