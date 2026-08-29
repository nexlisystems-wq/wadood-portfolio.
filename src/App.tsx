import { useState } from "react";
import Loader from "@/components/Loader";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import HireMeButton from "@/components/HireMeButton";
import HireMeModal from "@/components/HireMeModal";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Experience from "@/sections/Experience";
import Services from "@/sections/Services";
import Skills from "@/sections/Skills";
import Clients from "@/sections/Clients";
import MarketingResults from "@/sections/MarketingResults";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";

export default function App() {
  const [hireOpen, setHireOpen] = useState(false);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <Loader />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      <div className="noise-overlay bg-grain" />

      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Services />
        <Skills />
        <Clients />
        <MarketingResults />
        <Contact />
      </main>

      <Footer />

      <HireMeButton onClick={() => setHireOpen(true)} />
      <HireMeModal open={hireOpen} onClose={() => setHireOpen(false)} />
    </>
  );
}
