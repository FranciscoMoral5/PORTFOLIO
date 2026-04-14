function Footer({ email, github, whatsapp }) {
  return (
    <footer className="footer" id="contacto">
      <p className="section-label">CONTACTO</p>
      <h2>Hablemos</h2>
      <p className="footer-text">
        Podés encontrarme en las siguientes plataformas o escribirme directamente.
      </p>

      <div className="contact-grid">
        <a href={`mailto:${email}`} className="contact-card">
          <span>Email</span>
          <strong>{email}</strong>
        </a>

        <a href={github} target="_blank" rel="noreferrer" className="contact-card">
          <span>GitHub</span>
          <strong>Ver repositorio</strong>
        </a>

        <a href={whatsapp} target="_blank" rel="noreferrer" className="contact-card">
          <span>WhatsApp</span>
          <strong>Enviar mensaje</strong>
        </a>
      </div>
    </footer>
  )
}

export default Footer