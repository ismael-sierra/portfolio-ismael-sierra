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
        {/* Frontend */}
        <li>
          <img
            src="https://img.shields.io/badge/-HTML5-E34F26?style=flat&logo=html5&logoColor=white"
            alt="HTML5"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-CSS3-1572B6?style=flat&logo=css3"
            alt="CSS3"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-SASS-CC6699?style=flat&logo=sass&logoColor=white"
            alt="SASS"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-Bootstrap-7952B3?style=flat&logo=bootstrap&logoColor=white"
            alt="Bootstrap"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=000"
            alt="JavaScript"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-React-61DAFB?style=flat&logo=react&logoColor=000"
            alt="React"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-Astro-FF5D01?style=flat&logo=astro&logoColor=white"
            alt="Astro"
          />
        </li>

        {/* Backend */}
        <li>
          <img
            src="https://img.shields.io/badge/-Node.js-339933?style=flat&logo=node.js&logoColor=white"
            alt="Node.js"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-Express-000000?style=flat&logo=express&logoColor=white"
            alt="Express"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-PHP-777BB4?style=flat&logo=php&logoColor=white"
            alt="PHP"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-Java-007396?style=flat&logo=java&logoColor=white"
            alt="Java"
          />
        </li>

        {/* Multiplataforma */}
        <li>
          <img
            src="https://img.shields.io/badge/-Android-3DDC84?style=flat&logo=android&logoColor=white"
            alt="Android"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-Dart-0175C2?style=flat&logo=dart&logoColor=white"
            alt="Dart"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-Flutter-02569B?style=flat&logo=flutter&logoColor=white"
            alt="Flutter"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-JavaFX-007396?style=flat"
            alt="JavaFX"
          />
        </li>

        {/* Bases de datos */}
        <li>
          <img
            src="https://img.shields.io/badge/-MySQL-4479A1?style=flat&logo=mysql&logoColor=white"
            alt="MySQL"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-MongoDB-47A248?style=flat&logo=mongodb&logoColor=white"
            alt="MongoDB"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-SQLite-003B57?style=flat&logo=sqlite&logoColor=white"
            alt="SQLite"
          />
        </li>

        {/* APIs / Datos */}
        <li>
          <img
            src="https://img.shields.io/badge/-REST%20API-02569B?style=flat"
            alt="REST API"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-JSON-000000?style=flat&logo=json&logoColor=white"
            alt="JSON"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-XML-FF6600?style=flat&logo=xml&logoColor=white"
            alt="XML"
          />
        </li>

        {/* ERP / Empresa */}
        <li>
          <img
            src="https://img.shields.io/badge/-Odoo-714B67?style=flat&logo=odoo&logoColor=white"
            alt="Odoo"
          />
        </li>

        {/* Herramientas */}
        <li>
          <img
            src="https://img.shields.io/badge/-Git-F05032?style=flat&logo=git&logoColor=white"
            alt="Git"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-GitHub-181717?style=flat&logo=github"
            alt="GitHub"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-Postman-FF6C37?style=flat&logo=postman&logoColor=white"
            alt="Postman"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-VS%20Code-007ACC?style=flat&logo=visualstudiocode&logoColor=white"
            alt="VS Code"
          />
        </li>

        {/* DevOps / Deploy */}
        <li>
          <img
            src="https://img.shields.io/badge/-Vercel-000000?style=flat&logo=vercel"
            alt="Vercel"
          />
        </li>

        <li>
          <img
            src="https://img.shields.io/badge/-Render-46E3B7?style=flat"
            alt="Render"
          />
        </li>

        {/* CMS */}
        <li>
          <img
            src="https://img.shields.io/badge/-WordPress-21759B?style=flat&logo=wordpress&logoColor=white"
            alt="WordPress"
          />
        </li>
      </ul>
    </section>
  );
}

export default About;
