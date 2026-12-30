function ProjectCard({ project, lazyImages }) {
  const { id, name, description, technologies, link, images } = project;

  // La copia permite el bucle continuo del carrusel. Se oculta a lectores de
  // pantalla y al teclado para que cada captura se anuncie una sola vez.
  const renderImages = (isCopy) =>
    images.map(({ src, alt, width, height }) => (
      <a
        key={isCopy ? `${src}-copy` : src}
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className={isCopy ? "slider-copy" : undefined}
        aria-hidden={isCopy || undefined}
        tabIndex={isCopy ? -1 : undefined}
      >
        <img
          src={src}
          alt={isCopy ? "" : alt}
          width={width}
          height={height}
          loading={lazyImages ? "lazy" : undefined}
          className={`project-image ${id}-image`}
        />
      </a>
    ));

  return (
    <article className="project-card">
      <div className="slider-container">
        <div className="slider-track">
          {renderImages(false)}
          {renderImages(true)}
        </div>
      </div>

      <div className="project-info">
        <h3 className="project-name">{name}</h3>

        <p className="project-description">{description}</p>

        <div className="project-tech">
          {technologies.map((technology) => (
            <span key={technology} className="badge">
              {technology}
            </span>
          ))}
        </div>

        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
        >
          {link.label}
        </a>
      </div>
    </article>
  );
}

export default ProjectCard;
