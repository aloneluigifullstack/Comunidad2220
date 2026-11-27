import { useState } from "react";

import {
  FaArrowLeft,
  FaArrowRight,
  FaTimes,
  FaCalendarAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const eventos = [
  {
    dia: "7-8-9",
    mes: "DIC",
    titulo: "Viaje misionero a los Yaminahua",
    categoria: "Capacitación y Servicio",
    imagen: `${import.meta.env.BASE_URL}images/eventos/viaje_yaminahua/yaminahua.png`,
    imagenes: [
      `${import.meta.env.BASE_URL}images/eventos/viaje_yaminahua/post_1.jpg`,
      `${import.meta.env.BASE_URL}images/eventos/viaje_yaminahua/post_2.png`,
      
    ],
    modalidad: "Presencial",
    descripcion:
      "Tendremos un maravilloso tiempo con los habitantes de la etnia Yaminahua,  compartiremos del amor del Señor  y daremos una chocolatada evangelistica juntamente con los jóvenes de la Iglesia El shaddai. Súmate tu también.",
    ubicacion: "Mision Suiza en el Perú",
  },
  /*
  {
    dia: "18",
    mes: "OCT",
    titulo: "Taller de liderazgo",
    categoria: "Capacitación y servicio",
    imagen: `${import.meta.env.BASE_URL}images/liderazgo.jpg`,
    imagenes: [
      `${import.meta.env.BASE_URL}images/liderazgo.jpg`,
      `${import.meta.env.BASE_URL}images/liderazgo2.jpg`,
    ],
    modalidad: "Presencial",
    descripcion:
      "Una jornada de capacitación diseñada para desarrollar habilidades de liderazgo, trabajo en equipo y servicio dentro de nuestra comunidad.",
    ubicacion: "Comunidad 2220",
  },
  
  {
    dia: "25",
    mes: "OCT",
    titulo: "Noche de Adoración",
    categoria: "Banda Comunidad",
    imagen: `${import.meta.env.BASE_URL}images/adoracion.jpg`,
    imagenes: [
      `${import.meta.env.BASE_URL}images/adoracion.jpg`,
      `${import.meta.env.BASE_URL}images/adoracion2.jpg`,
    ],
    modalidad: "En vivo",
    descripcion:
      "Una noche especial para compartir juntos un tiempo de adoración, música y comunión, celebrando nuestra fe como una sola familia.",
    ubicacion: "Comunidad 2220",
  },
  */
];

export default function Section2() {
  const [eventoSeleccionado, setEventoSeleccionado] = useState(null);

  const [imagenActiva, setImagenActiva] = useState(0);

  const desplazar = (direccion) => {
    const carrusel = document.getElementById("carrusel-eventos");

    carrusel?.scrollBy({
      left: direccion * 300,
      behavior: "smooth",
    });
  };

  const abrirModal = (evento) => {
    setEventoSeleccionado(evento);
    setImagenActiva(0);
  };

  const cerrarModal = () => {
    setEventoSeleccionado(null);
    setImagenActiva(0);
  };

  return (
    <>
      <section className="seccion-eventos" id="eventos">
        <div className="container">
          <div className="eventos-cabecera">
            <div>
              <h2>Próximos eventos</h2>
              <p>No te pierdas lo que se viene. ¡Sé parte de estas actividades! Sirviendo juntos a Dios.</p>
            </div>

            <div className="eventos-controles">
              <a href="#contacto" className="ver-todos">
                Ver todos →
              </a>

              <button
                aria-label="Eventos anteriores"
                onClick={() => desplazar(-1)}
              >
                <FaArrowLeft />
              </button>

              <button
                aria-label="Siguientes eventos"
                onClick={() => desplazar(1)}
              >
                <FaArrowRight />
              </button>
            </div>
          </div>

          <div className="eventos-carrusel" id="carrusel-eventos">
            {eventos.map((evento) => (
              <article
                className="evento-card"
                key={evento.titulo}
                onClick={() => abrirModal(evento)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    abrirModal(evento);
                  }
                }}
              >
                <div className="evento-imagen">
                  <img src={evento.imagen} alt={evento.titulo} />

                  <div className="evento-fecha">
                    <strong>{evento.dia}</strong>
                    <span>{evento.mes}</span>
                  </div>
                </div>

                <div className="evento-contenido">
                  <h3>{evento.titulo}</h3>
                  <p>{evento.categoria}</p>

                  <span className="evento-modalidad">{evento.modalidad}</span>

                  <span className="evento-ver-mas">Ver detalles →</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL DEL EVENTO */}
      {eventoSeleccionado && (
        <div className="evento-modal-overlay" onClick={cerrarModal}>
          <div className="evento-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="evento-modal-cerrar"
              onClick={cerrarModal}
              aria-label="Cerrar modal"
            >
              <FaTimes />
            </button>

            <div className="evento-modal-grid">
              {/* GALERÍA */}
              <div className="evento-modal-galeria">
                <div className="evento-modal-principal">
                  <img
                    src={eventoSeleccionado.imagenes[imagenActiva]}
                    alt={eventoSeleccionado.titulo}
                  />
                </div>

                {eventoSeleccionado.imagenes.length > 1 && (
                  <div className="evento-modal-miniaturas">
                    {eventoSeleccionado.imagenes.map((imagen, index) => (
                      <button
                        key={index}
                        className={imagenActiva === index ? "activa" : ""}
                        onClick={() => setImagenActiva(index)}
                      >
                        <img src={imagen} alt={`Imagen ${index + 1}`} />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* INFORMACIÓN */}
              <div className="evento-modal-info">
                <span className="evento-modal-categoria">
                  {eventoSeleccionado.categoria}
                </span>

                <h2>{eventoSeleccionado.titulo}</h2>

                <p className="evento-modal-descripcion">
                  {eventoSeleccionado.descripcion}
                </p>

                <div className="evento-modal-datos">
                  <div>
                    <FaCalendarAlt />
                    <span>
                      {eventoSeleccionado.dia} de {eventoSeleccionado.mes}
                    </span>
                  </div>

                  <div>
                    <FaMapMarkerAlt />
                    <span>{eventoSeleccionado.ubicacion}</span>
                  </div>
                </div>

                <span className="evento-modal-modalidad">
                  {eventoSeleccionado.modalidad}
                </span>

                <button className="evento-modal-boton" onClick={cerrarModal}>
                  Cerrar información
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="seccion-mision">
        <div className="mision-contenido">
          <span>NUESTRA COMUNIDAD</span>

          <h2>
            Más que una iglesia,
            <br />
            <em>una familia</em>
          </h2>

          <p>
            Somos una comunidad que crece, sirve y adora. Te invitamos a ser
            parte de esta historia.
          </p>

          <a href="#contacto" className="btn-dorado">
            Conoce nuestra comunidad
          </a>
        </div>
      </section>
    </>
  );
}
