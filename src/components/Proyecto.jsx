function Proyecto({ titulo, descripcion, tecnologias, link }) {
    return (
        <article className="project-card">
            <div className="project-content">
                <h3>{titulo}</h3>
                <p>{descripcion}</p>

                <ul className="tech-list-project">
                    {tecnologias.map((tecnologia, index) => (
                        <li key={index}>{tecnologia}</li>
                    ))}
                </ul>
            </div>

            <a href={link} target="_blank" rel="noreferrer" className="project-link">
                Ver proyecto
            </a>
        </article>
    )
}

export default Proyecto