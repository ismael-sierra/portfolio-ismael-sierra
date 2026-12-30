import { technologies } from "../data/technologies";
import "./About.css";

function About() {
  return (
    <section className="about-section">
      <h2 className="about-title">Sobre mí</h2>

      <p className="about-text">
        Soy Ismael Sierra Vega, desarrollador Full Stack apasionado por la
        tecnología y el desarrollo de software. He finalizado el Grado Superior
        en Desarrollo de Aplicaciones Web (DAW), el Grado Superior en Desarrollo
        de Aplicaciones Multiplataforma (DAM) y un Máster especializado en
        Desarrollo Full Stack & Inteligencia Artificial.
      </p>

      <p className="about-text">
        Me considero una persona proactiva, con gran capacidad de adaptación y
        orientada al trabajo en equipo. Disfruto enfrentándome a nuevos retos,
        aprendiendo constantemente y mejorando tanto a nivel técnico como
        personal. Busco oportunidades donde seguir creciendo como desarrollador
        y aportar valor con soluciones eficientes y bien diseñadas.
      </p>

      <h3 className="tech-subtitle">Tecnologías que utilizo</h3>

      <ul className="tech-badges">
        {technologies.map(({ name, badge }) => (
          <li key={name}>
            <img src={badge} alt={name} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default About;
