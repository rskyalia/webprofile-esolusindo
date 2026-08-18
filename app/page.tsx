import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import MitraSection from "./components/MitraSection";
import ProductSection from "./components/ProductSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <MitraSection />
        <ProductSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
