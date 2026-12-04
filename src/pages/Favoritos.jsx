import { Link } from 'react-router-dom';
import { useCloset } from '../context/ClosetContext';
import TarjetaPrenda from '../components/TarjetaPrenda';
import './Favoritos.css';

/**
 * Da formato legible en español formal a una fecha ISO almacenada.
 * @param {string} fechaIso - Cadena de fecha en formato ISO.
 * @returns {string} Fecha formateada o cadena vacía si no es válida.
 */
function formatearFecha(fechaIso) {
  if (!fechaIso) return '';
  const fecha = new Date(fechaIso);
  if (Number.isNaN(fecha.getTime())) return '';
  return fecha.toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/**
 * Página Favoritos: muestra los outfits guardados y marcados como favoritos.
 * Cuando no hay outfits guardados, presenta un mensaje cordial con acceso al Creador de Outfits.
 */
function Favoritos() {
  const { outfits, favoritos, alternarFavorito } = useCloset();

  // Filtra los outfits guardados cuyo identificador se encuentre en favoritos
  const outfitsFavoritos = outfits.filter((outfit) =>
    favoritos.includes(outfit.id)
  );

  return (
    <div className="favoritos-pagina">
      <header className="encabezado-seccion">
        <span className="detalle-script">Colección personal</span>
        <h1>Outfits Favoritos</h1>
        <p>
          Consulte las combinaciones que ha guardado y seleccionado como predilectas
          para sus distintas ocasiones.
        </p>
      </header>

      {outfitsFavoritos.length > 0 ? (
        <>
          <p className="favoritos-contador">
            Mostrando <strong>{outfitsFavoritos.length}</strong>{' '}
            {outfitsFavoritos.length === 1 ? 'outfit guardado' : 'outfits guardados'}
          </p>

          <section
            className="favoritos-lista"
            aria-label="Outfits guardados como favoritos"
          >
            {outfitsFavoritos.map((outfit) => {
              const fechaTexto = formatearFecha(outfit.fechaCreacion);

              return (
                <article
                  key={outfit.id}
                  className="favorito-tarjeta tarjeta-editorial"
                >
                  <div className="favorito-cabecera">
                    <div className="favorito-meta">
                      <h2 className="titulo-editorial favorito-titulo">
                        {outfit.nombre}
                      </h2>
                      <div className="favorito-etiquetas">
                        {outfit.ocasion && (
                          <span className="favorito-ocasion">
                            Ocasión: {outfit.ocasion}
                          </span>
                        )}
                        {fechaTexto && (
                          <span className="favorito-fecha">
                            Guardado el {fechaTexto}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="btn-secundario favorito-btn-quitar"
                      onClick={() => alternarFavorito(outfit.id)}
                    >
                      ♥ Quitar de favoritos
                    </button>
                  </div>

                  <div className="favorito-prendas-grid">
                    {outfit.prendas?.map((prenda) => (
                      <TarjetaPrenda key={prenda.id} prenda={prenda} compacta />
                    ))}
                  </div>
                </article>
              );
            })}
          </section>
        </>
      ) : (
        /* Mensaje amable cuando no existen outfits guardados */
        <section
          className="favoritos-vacio tarjeta-editorial"
          aria-labelledby="favoritos-vacio-titulo"
        >
          <span className="favoritos-vacio-cinta" aria-hidden="true" />

          <span className="favoritos-vacio-icono" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20.5s-7.5-4.7-9.2-9.2C1.6 8 3.8 4.8 7.2 4.8c2 0 3.7 1 4.8 2.5 1.1-1.5 2.8-2.5 4.8-2.5 3.4 0 5.6 3.2 4.4 6.5-1.7 4.5-9.2 9.2-9.2 9.2Z" />
            </svg>
          </span>

          <h2 id="favoritos-vacio-titulo" className="titulo-editorial">
            Aún no tiene outfits guardados
          </h2>

          <p>
            Su galería de favoritos se encuentra disponible para conservar sus mejores
            combinaciones. Le invitamos cordialmente a visitar el{' '}
            <strong>Creador de Outfits</strong> para diseñar su primer conjunto.
          </p>

          <div className="favoritos-vacio-acciones">
            <Link to="/outfits" className="btn-primario">
              Ir al Creador de Outfits
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

export default Favoritos;
