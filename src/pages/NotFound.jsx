import { Link } from "react-router-dom";
import "./Home.css";

function NotFound() {
  return (
    <section className="home-section">
      <h1 className="home-title">Página no encontrada</h1>
      <p className="home-description">
        La página que buscas no existe o ha cambiado de dirección.
      </p>
      <Link to="/" className="home-button">
        Volver al inicio
      </Link>
    </section>
  );
}

export default NotFound;
