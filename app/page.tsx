import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Domain from "@/components/Domain";
import Spaces from "@/components/Spaces";
import Events from "@/components/Events";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <Domain />
        <Spaces />
        <Events />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
