
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import logo from "../assets/LUMIT.png";

const links = [
  { name: "Cursos", href: "/cursos" },
  { name: "Precios", href: "/precios" },
  { name: "Nosotros", href: "/nosotros" },
  { name: "Contacto", href: "/nosotros#contacto" },
  { name: "Ser profesor/a", href: "/ser-profesor" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  const handleWhatsApp = () => {
    document.dispatchEvent(new Event("lumit-whatsapp"));
    setOpen(false);
  };

  const handleMenuToggle = () => {
    setOpen((current) => !current);
  };

  return (
    <header className="header">
      <div className="nav-container">

        {/* LOGO OFICIAL */}
        <a
          href="/"
          className="brand"
          aria-label="Lumit Clases - Inicio"
        >
          <img
            src={logo}
            alt="Lumit Clases"
            className="brand-logo"
          />
        </a>

        {/* NAVEGACIÓN */}
        <nav
          id="lumit-navigation"
          className={`nav-links ${open ? "active" : ""}`}
          aria-label="Navegación principal"
        >
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.name}
            </a>
          ))}

          {/* BOTÓN MÓVIL */}
          <button
            type="button"
            className="mobile-cta"
            onClick={handleWhatsApp}
          >
            Probar una clase gratis
            <ArrowUpRight size={17} />
          </button>
        </nav>

        {/* BOTÓN DESKTOP */}
        <button
          type="button"
          className="header-cta"
          onClick={handleWhatsApp}
        >
          Probar una clase gratis
          <ArrowUpRight size={17} />
        </button>

        {/* MENÚ RESPONSIVE */}
        <button
          type="button"
          className="menu-toggle"
          onClick={handleMenuToggle}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="lumit-navigation"
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>
    </header>
  );
}
