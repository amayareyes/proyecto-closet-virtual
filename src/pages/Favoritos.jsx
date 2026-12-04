import { Link } from 'react-router-dom';
import { Calendar, HeartOff, Layers } from 'lucide-react';
import { useCloset } from '../context/ClosetContext';
import PrendaVisual from '../components/PrendaVisual';
import './Favoritos.css';

/**
 * Da formato breve en español a una fecha ISO almacenada.
 * @param {string} fechaIso - Cadena de fecha en formato ISO.
 * @returns {string} Fecha formateada o cadena vacía si no es válida.
 */
function formatearFecha(fechaIso) {
  if (!fechaIso) return '';
  const fecha = new Date(fechaIso);
  if (Number.isNaN(fecha.getTime())) return '';
  return fecha.toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Ilustración SVG sencilla para el estado vacío de Favoritos.
 */
function IlustracionSinFavoritos() {
  return (
    <svg
      viewBox="0 0 180 140"
      fill="none"
      className="favoritos-vacio-svg"
      aria-hidden="true"
    >
      <circle cx="90" cy="72" r="56" fill="#FCEAF0" />
      <circle cx="136" cy="36" r="10" fill="#F3C9D3" opacity="0.8" />
      <circle cx="42" cy="96" r="7" fill="#E26A8D" opacity="0.25" />
      {/* Gancho minimalista */}
      <path
        d="M90 38c0-6.6 5.4-12 12-12s12 5.4 12 12c0 5.1-3.4 9.2-8.2 10.6L90 54l-42 24c-3.5 2-2.1 7.4 2 7.4h80c4.1 0 5.5-5.4 2-7.4L90 54"
        stroke="#9E2F58"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Corazón central */}
      <path
        d="M90 112s-16-10-19.6-19.6C68 85.8 72.4 79 79.6 79c4.2 0 7.9 2.2 10.4 5.4C92.5 81.2 96.2 79 100.4 79c7.2 0 11.6 6.8 9.2 13.4C106 102 90 112 90 112Z"
        fill="#E26A8D"
        fillOpacity="0.25"
        stroke="#9E2F58"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Página Favoritos: muestra los outfits guardados con un collage compuesto
 * en una sola imagen, nombre en cursiva y botón discreto para quitar.
 */
function Favoritos() {
  const { outfits, favoritos, alternarFavorito } = useCloset();

  const outfitsFavoritos = outfits.filter((outfit) =>
    favoritos.includes(outfit.id)
  );

  return (
    <div className="favoritos-pagina">
      <header className="encabezado-seccion">
        <h1>
          Tus <span className="titulo-cursiva">favoritos</span>
        </h1>
        <p>Los looks que más te gustan, listos para cuando los necesites.</p>
      </header>

      {outfitsFavoritos.length > 0 ? (
        <section
          className="favoritos-grid"
          aria-label="Outfits guardados como favoritos"
        >
          {outfitsFavoritos.map((outfit) => {
            const fechaTexto = formatearFecha(outfit.fechaCreacion);
            const piezas = (outfit.prendas || []).slice(0, 4);

            return (
              <article
                key={outfit.id}
                className="favorito-tarjeta tarjeta-editorial"
              >
                {/* Imagen compuesta tipo collage de todas las prendas del outfit */}
                <div
                  className={`favorito-collage favorito-collage--${Math.max(
                    1,
                    piezas.length
                  )}`}
                >
                  {piezas.map((prenda) => (
                    <div key={prenda.id} className="favorito-collage-celda">
                      <PrendaVisual prenda={prenda} iconoSize={24} />
                    </div>
                  ))}

                  {outfit.ocasion && (
                    <span className="favorito-ocasion">{outfit.ocasion}</span>
                  )}
                </div>

                {/* Pie de tarjeta con nombre en cursiva y botón discreto para quitar */}
                <div className="favorito-cuerpo">
                  <div className="favorito-cabecera">
                    <h2 className="titulo-cursiva favorito-titulo">
                      {outfit.nombre}
                    </h2>

                    <button
                      type="button"
                      className="favorito-btn-quitar"
                      onClick={() => alternarFavorito(outfit.id)}
                      aria-label={`Quitar ${outfit.nombre} de favoritos`}
                      title="Quitar de favoritos"
                    >
                      <HeartOff size={15} strokeWidth={1.9} aria-hidden="true" />
                      <span>Quitar</span>
                    </button>
                  </div>

                  <div className="favorito-pie-meta">
                    <span>
                      {outfit.prendas?.length || 0}{' '}
                      {(outfit.prendas?.length || 0) === 1 ? 'prenda' : 'prendas'}
                    </span>
                    {fechaTexto && (
                      <span className="favorito-fecha">
                        <Calendar size={12} strokeWidth={2} aria-hidden="true" />
                        <span>{fechaTexto}</span>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <section
          className="favoritos-vacio tarjeta-editorial"
          aria-labelledby="favoritos-vacio-titulo"
        >
          <IlustracionSinFavoritos />

          <h2 id="favoritos-vacio-titulo" className="titulo-editorial">
            Aún no tienes favoritos, crea tu primer outfit
          </h2>

          <p>Combina tus prendas favoritas y guárdalas aquí para tenerlas a la mano.</p>

          <Link to="/outfits" className="btn-primario">
            <Layers size={16} strokeWidth={2} aria-hidden="true" />
            <span>Ir al Creador</span>
          </Link>
        </section>
      )}
    </div>
  );
}

export default Favoritos;
