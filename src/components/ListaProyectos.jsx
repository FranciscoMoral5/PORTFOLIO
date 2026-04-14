import Proyecto from "./Proyecto"

function ListaProyectos({ proyectos }) {
  return (
    <div className="projects-grid">
      {proyectos.map((proyecto) => (
        <Proyecto
          key={proyecto.id}
          titulo={proyecto.titulo}
          descripcion={proyecto.descripcion}
          tecnologias={proyecto.tecnologias}
          link={proyecto.link}
        />
      ))}
    </div>
  )
}

export default ListaProyectos