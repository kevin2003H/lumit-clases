
import { useEffect } from "react";

import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import FeatureCards from "./components/FeatureCards.jsx";

import { getWhatsAppUrl } from "./config/links.js";

import "./styles/global.css";

function App() {
  useEffect(() => {
    const handleWhatsApp = () => {
      const url = getWhatsAppUrl();

      if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
      } else {
        alert(
          "El número oficial de WhatsApp de Lumit Clases está pendiente de configuración."
        );
      }
    };

    document.addEventListener("lumit-whatsapp", handleWhatsApp);

    return () => {
      document.removeEventListener("lumit-whatsapp", handleWhatsApp);
    };
  }, []);

  return (
    <>
      <Header />
      <Hero />
      <FeatureCards />
    </>
  );
}

export default App;
