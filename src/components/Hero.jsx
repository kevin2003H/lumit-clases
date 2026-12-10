
import {
  ArrowRight,
  Sparkles,
  Code2,
  BrainCircuit
} from "lucide-react";

import heroImage from "../assets/hero.png";

export default function Hero() {
  return (
    <main className="hero">

      {/* IMAGEN DE FONDO */}
      <div
        className="hero-photo"
        style={{ backgroundImage: `url(${heroImage})` }}
        aria-hidden="true"
      />

      {/* CAPA OSCURA */}
      <div className="hero-grid" />

      {/* CONTENIDO PRINCIPAL */}
      <div className="hero-content">

        <div className="hero-label">
          <Sparkles size={15} />
          <span>APRENDE · CREA · INNOVA</span>
        </div>

        <h1>
          Domina <span className="gradient-text">IA</span>,
          <br />
          matemáticas y
          <br />
          <span className="gradient-text">
            programación.
          </span>
        </h1>

        <p className="hero-description">
          Con clases individuales o grupales para niños,
          adolescentes y adultos.
        </p>

        <div className="hero-actions">

          <button
            className="btn-primary"
            onClick={() =>
              document.dispatchEvent(
                new Event("lumit-whatsapp")
              )
            }
          >
            Obtén una clase de prueba
            <ArrowRight size={19} />
          </button>

          <a href="/cursos" className="btn-secondary">
            Cursos y Precios
          </a>

        </div>

        <div className="hero-bottom">

          <div className="hero-feature">
            <BrainCircuit size={19} />
            <span>Inteligencia artificial</span>
          </div>

          <div className="hero-feature">
            <Code2 size={19} />
            <span>Programación</span>
          </div>

        </div>
      </div>

      {/* DECORACIÓN TECNOLÓGICA */}
      <div className="hero-decoration" aria-hidden="true">

        <div className="formula formula-one">
          f(x) = ax² + bx + c
        </div>

        <div className="formula formula-two">
          ∑ xᵢ = ∫ f(x) dx
        </div>

        <div className="formula formula-three">
          E = mc²
        </div>

        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />

        <div className="floating-symbol symbol-one">
          ∑
        </div>

        <div className="floating-symbol symbol-two">
          π
        </div>

        <div className="floating-symbol symbol-three">
          √
        </div>

        <div className="hero-glow" />

        <div className="hero-orb">
          <div className="orb-content">
            <BrainCircuit size={52} strokeWidth={1.2} />
            <span>LEARN DIFFERENT</span>
          </div>
        </div>

      </div>

    </main>
  );
}
