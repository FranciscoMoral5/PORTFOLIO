function Header({ nombre, profesion, foto }) {
  return (
    <header className="hero">
      <div className="hero-text">
        <p className="section-label">PORTFOLIO PERSONAL</p>
        <h1>{nombre}</h1>
        <p className="hero-role">{profesion}</p>
        <p className="hero-description">
        </p>

        <div className="hero-buttons">

          <a href="#contacto" className="secondary-button">
            Contacto
          </a>
        </div>
      </div>

      <div className="hero-image-container">
        <img src="IMG_5444.jpeg" alt={nombre} className="hero-image" />
      </div>
    </header>
  )
}

export default Header