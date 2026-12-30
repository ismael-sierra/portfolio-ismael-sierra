import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Moon, Sun, Menu, X } from "lucide-react";
import "./Navbar.css";

function Navbar({ darkMode, toggleDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="logo" onClick={closeMenu}>
          Ismael Sierra Vega
        </Link>

        <nav id="main-nav" className={`nav-links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>
            Inicio
          </NavLink>
          <NavLink to="/about" onClick={closeMenu}>
            Sobre mí
          </NavLink>
          <NavLink to="/projects" onClick={closeMenu}>
            Proyectos
          </NavLink>
          <NavLink to="/contact" onClick={closeMenu}>
            Contacto
          </NavLink>
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            onClick={toggleDarkMode}
            className="theme-toggle"
            aria-label={darkMode ? "Activar modo claro" : "Activar modo oscuro"}
          >
            {darkMode ? <Sun /> : <Moon />}
          </button>
          <button
            type="button"
            onClick={toggleMenu}
            className="menu-toggle"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
