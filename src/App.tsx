import { useState } from "react";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Destinations } from "./components/Destinations";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Process } from "./components/Process";
import { Services } from "./components/Services";

export default function App() {
  const [selectedService, setSelectedService] = useState("");

  function chooseService(service: string) {
    setSelectedService(service);
    // Let CSS scroll-behavior decide (auto under prefers-reduced-motion).
    document.getElementById("contact")?.scrollIntoView({ block: "start" });
  }

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-50 -translate-y-24 bg-ink px-4 py-3 text-sm font-bold text-paper transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Services onChoose={chooseService} />
        <About />
        <Destinations />
        <Process />
        <FAQ />
        <Contact
          selectedService={selectedService}
          setSelectedService={setSelectedService}
        />
      </main>
      <Footer />
    </>
  );
}
