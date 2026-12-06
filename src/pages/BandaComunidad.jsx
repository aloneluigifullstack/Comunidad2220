import { FaMusic, FaYoutube, FaInstagram } from "react-icons/fa";
import Section2 from "../components/Section2";

import "../BandaComunidad.css";

export default function BandaComunidad() {
  const baseUrl = import.meta.env.BASE_URL;

  const fondoPrincipal = `${baseUrl}images/comunidad1.jpg`;
  const fondoMusica = `${baseUrl}images/comunidad2.jpg`;


  const videosbandacomunidad = [
    {
      id: 1,
      titulo:
        "Canción en el evangelio de Dios- Ivan Rodríguez y Josué Ramirez",
      plataforma: "YouTube",
      url: "https://www.youtube.com/embed/1BR9x6rNlWA",
    },
    {
      id: 2,
      titulo: "Cover Otro Color- Puerto Seguro/ Banda Comunidad",
      plataforma: "Facebook",
      url: "https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/reel/1183270905626132",
    },
    {
      id: 3,
      titulo: "Si tu presencia conmigo no va- Oasis Ministry/ Ivan Rodríguez y Johana R.",
      plataforma: "Facebook",
      url: "https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/reel/307416002246212",
    },
    {
      id: 4,
      titulo: "Samuel del Castillo- canción propia.",
      plataforma: "Facebook",
      url: "https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/reel/1150730576581287",
    },
  ];


  return (
    <main className="pagina-interna pagina-banda">
      {/* HERO CON FONDO PARALLAX */}
      <section
        className="pagina-contenido banda-parallax banda-hero"
        style={{
          backgroundImage: `
            linear-gradient(
              110deg,
              rgba(20, 10, 32, 0.88),
              rgba(20, 10, 32, 0.55)
            ),
            url("${fondoPrincipal}")
          `,
        }}
      >
        <div className="banda-contenido-interior">
          <span className="pagina-etiqueta">MÚSICA · MENSAJE · VIDA</span>

          <h1>Banda Comunidad</h1>

          <div className="mision-texto">
            <ul>
              <li>
                Utiliza dones y talentos musicales al servicio de la obra
                misionera.
              </li>

              <li>
                Reconoce la alabanza como una expresión de adoración al Dios que
                conocemos.
              </li>

              <li>
                Apoya a la iglesia local y a otros ministerios mediante la
                música y la alabanza.
              </li>

              <li>
                Enfoca la alabanza no solo en el ámbito congregacional, sino
                también como testimonio en todos los contextos culturales,
                exaltando al Señor.
              </li>
            </ul>
          </div>

          <div className="banda-acciones">
            <a href="#musica" className="pagina-boton">
              <FaMusic />
              Conoce nuestra música
            </a>

            <a
              href="https://www.youtube.com/@BandaComunidad"
              target="_blank"
              rel="noopener noreferrer"
              className="pagina-boton pagina-boton-secundario"
            >
              <FaYoutube />
              YouTube
            </a>
          </div>
        </div>
      </section>

      {/* SECCIÓN DE MÚSICA CON PARALLAX */}
      <section
        className="pagina-detalle banda-parallax banda-musica"
        id="musica"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(18, 12, 28, 0.82),
              rgba(18, 12, 28, 0.88)
            ),
            url("${fondoMusica}")
          `,
        }}
      >
        <article className="banda-tarjeta">
          <FaMusic className="banda-icono-seccion" />

          <h2>Canciones y videos</h2>

          <p>
            Aquí podrás integrar videoclips, presentaciones en vivo y
            lanzamientos.
          </p>

          <a
            href="https://www.youtube.com/@BandaComunidad"
            target="_blank"
            rel="noopener noreferrer"
            className="pagina-boton"
          >
            <FaYoutube />
            Ver videos
          </a>
        </article>

        <article className="banda-tarjeta">
          <FaInstagram className="banda-icono-seccion" />

          <h2>Síguenos</h2>

          <p>
            Descubre nuestras novedades y próximas presentaciones en redes
            sociales.
          </p>

          <a
            href="https://www.instagram.com/comunidad.2220/"
            target="_blank"
            rel="noopener noreferrer"
            className="pagina-boton pagina-boton-secundario"
          >
            <FaInstagram />
            Instagram
          </a>
        </article>
      </section>
      <br></br>
      {/* =====================================
          SECCIÓN DE VIDEOS
           ===================================== */}

        <section className="bc-videos" id="bc-videos">
          <div className="bc-videos-encabezado">
            <span>MUSICA-ALABANZAS</span>

            <h2>Canciones y Musica cristiana</h2>

            <p>
              Conoce sobre nuestras canciones, covers, alabanzas para la gloria de Dios.
            </p>
          </div>

          <div className="bc-videos-grid">
            {videosbandacomunidad.map((video) => (
              <article className="bc-video-card" key={video.id}>
                <div className="bc-video-reproductor">
                  <iframe
                    src={video.url}
                    title={video.titulo}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write;
            encrypted-media; gyroscope; picture-in-picture;
            web-share"
                    allowFullScreen
                  />
                </div>

                <div className="bc-video-contenido">
                  <span className="bc-video-plataforma">
                    {video.plataforma}
                  </span>

                  <h3>{video.titulo}</h3>
                </div>
              </article>
            ))}
          </div>
        </section>
        <br></br>
      <Section2 />
    </main>
  );
}
