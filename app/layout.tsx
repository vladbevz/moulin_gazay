import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
});

export const metadata: Metadata = {
  title: "Moulin Gazay — Restaurant Événementiel à Nîmes",
  description:
    "Domaine d'exception bâti sur les vestiges d'un moulin du XIXème siècle. Mariages, séminaires, réceptions familiales dans un cadre de verdure unique au cœur de Nîmes.",
  keywords: "moulin gazay, restaurant nîmes, salle mariage nîmes, séminaire nîmes, événementiel gard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${playfairDisplay.variable} ${lato.variable} antialiased`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
