import { useState } from "react"

function Contacto() {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    asunto: "",
    mensaje: "",
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Mensaje enviado, muchas gracias por contactarme!")
  }

  return (
    <section className="contact-section">
      <h2>Trabajemos juntos</h2>
      <p>
        ¿Tenés una idea o proyecto en mente? Estoy disponible para ayudarte a hacerlo realidad.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={form.nombre}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Correo electrónico"
          value={form.email}
          onChange={handleChange}
        />

        <input
          type="text"
          name="asunto"
          placeholder="Asunto"
          value={form.asunto}
          onChange={handleChange}
        />

        <textarea
          name="mensaje"
          placeholder="Contame sobre tu proyecto..."
          rows="5"
          value={form.mensaje}
          onChange={handleChange}
        />

        <button type="submit" className="contact-button">
          Enviar mensaje
        </button>
      </form>
    </section>
  )
}

export default Contacto