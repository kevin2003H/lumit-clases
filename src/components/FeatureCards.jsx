
import {
  ArrowUpRight,
  Code2,
  Lightbulb,
} from "lucide-react";

const cards = [
  {
    number: "01",
    category: "FORMACIÓN TECNOLÓGICA",
    title: "Cursos",
    description:
      "Explora el mundo de la tecnología, la inteligencia artificial y la programación.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Aprendizaje tecnológico y trabajo frente a un computador",
    tags: ["Tecnología", "IA", "Programación"],
    href: "/cursos",
    visual: "code",
  },
  {
    number: "02",
    category: "APRENDIZAJE PERSONALIZADO",
    title: "Apoyos académicos",
    description:
      "Fortalece tus conocimientos y desarrolla nuevas habilidades en matemáticas.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Entorno educativo de enseñanza y aprendizaje",
    tags: ["Matemáticas", "Acompañamiento"],
    href: "/precios",
    visual: "math",
  },
];

export default function FeatureCards() {
  return (
    <section className="features-section" id="explorar">

      <div className="section-heading">
        <div>
          <span className="eyebrow">DESCUBRE LUMIT</span>
          <h2>
            Aprender puede ser <span>extraordinario.</span>
          </h2>
        </div>

        <p>
          Nuevas ideas, conocimientos y herramientas para
          desarrollar todo tu potencial.
        </p>
      </div>

      <div className="feature-grid">

        {cards.map((card) => (
          <a
            href={card.href}
            className="feature-card"
            key={card.number}
          >

            {/* IMAGEN DE LA TARJETA */}
            <div className="card-visual">

              <img
                src={card.image}
                alt={card.imageAlt}
                className="card-photo"
                loading="lazy"
              />

              <div className="card-image-overlay" />

              <div className="card-number">
                {card.number}
              </div>

              <div className="visual-orbit" />

              <div className="visual-light" />

              <div className="visual-code">
                {card.visual === "code" ? (
                  <>
                    <Code2 size={18} />
                    {"< learn(); />"}
                  </>
                ) : (
                  <>
                    <Lightbulb size={18} />
                    {"E = mc²"}
                  </>
                )}
              </div>

            </div>

            {/* INFORMACIÓN */}
            <div className="card-body">

              <span className="card-category">
                {card.category}
              </span>

              <div className="card-title-row">
                <h3>{card.title}</h3>

                <span className="card-arrow">
                  <ArrowUpRight size={21} />
                </span>
              </div>

              <p>{card.description}</p>

              <div className="card-tags">
                {card.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

            </div>

          </a>
        ))}

      </div>
    </section>
  );
}
