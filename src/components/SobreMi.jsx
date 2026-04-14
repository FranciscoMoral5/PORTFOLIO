function SobreMi({ descripcion, tecnologias }) {
    return (
        <section className="section">
            <p className="section-label">SOBRE MÍ</p>
            <h2>Quién soy</h2>
            <p className="section-text">{descripcion}</p>

            <ul className="tech-list">
                {tecnologias.map((tecnologia, index) => (
                    <li key={index}>{tecnologia}</li>
                ))}
            </ul>
        </section>
    )
}

export default SobreMi