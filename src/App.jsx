import "./App.css"
import Header from "./components/Header"
import SobreMi from "./components/SobreMi"
import ListaProyectos from "./components/ListaProyectos"
import Footer from "./components/Footer"

function App() {
  const proyectos = [
    {
      id: 1,
      titulo: "Sistema de Inmobiliaria",
      descripcion:
        "Aplicación web moderna para gestionar propiedades, alquileres, contratos, pagos e inquilinos desde cualquier dispositivo.",
      tecnologias: ["React", "Node.js", "MongoDB"],
      link: "https://github.com/tuusuario/proyecto-inmobiliaria",
    },
    {
      id: 2,
      titulo: "Tienda Online de Comida Rapida",
      descripcion:
        "E-commerce responsive con catálogo de productos, carrito y diseño adaptable a celulares y computadoras.",
      tecnologias: ["React", "JavaScript", "CSS"],
      link: "https://github.com/tuusuario/tienda-online",
    },
    {
      id: 3,
      titulo: "Mini Slot Machine",
      descripcion:
        "Juego simple desarrollado en React que simula una tragamonedas usando componentes, props, estado y eventos.",
      tecnologias: ["React", "Vite", "CSS"],
      link: "https://github.com/tuusuario/slot-machine-react",
    },
  ]

  return (
    <div className="app dark">
      <div className="container">
        <Header
          nombre="Hola, soy Francisco Moral"
          profesion="Analista de Sistemas | Desarrollador Web"
          foto="https://via.placeholder.com/180"
        />

        <SobreMi
          descripcion="Soy estudiante del ultimo año de Analista de Sistemas en el Instituto Leibnitz me interesa el desarrollo de aplicaciones web modernas, prolijas y funcionales. Estas son las herramientas que manejo y utilizo en el dia a dia:"
          tecnologias={[
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "Node.js",
            "MongoDB",
          ]}
        />

        <section className="section">
          
            <div>
              <p className="section-label">PORTFOLIO</p>
              <h2>Mis proyectos</h2>
            </div>
        

          <ListaProyectos proyectos={proyectos} />
        </section>

        <Footer
          email="franmoral227@gmail.com"
          github="https://github.com/FranciscoMoral5"
          whatsapp="https://wa.me/5493535697859"
        />
      </div>
    </div>
  )
}

export default App