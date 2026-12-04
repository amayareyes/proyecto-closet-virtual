import { Link } from 'react-router-dom';
import { useCloset } from '../context/ClosetContext';
import TarjetaPrenda from '../components/TarjetaPrenda';
import './Favoritos.css';

/**
 * Página Favoritos: muestra los outfits guardados y marcados como favoritos.
 */
function Favoritos() {
  const { outfits, favoritos, alternarFavorito } = useCloset();

  // Filtra los outfits guardados cuyo id se encuentre en favoritos
  const outfitsFavoritos = outfits.filter((outfit) =>
    favoritos.includes(outfit.id)
  );

  return (
    <div className="favoritos-pagina">
      <header className="encabezado-seccion">
        <span className="detalle-script">Colección personal</span>
        <h1>Outfits Favoritos</h1>
        <p>
          Consulte las combinaciones que ha guardado desde el tablero principal o el
          creador de outfits.
        </p>
      </header>

      {outfitsFavoritos.length > 0 ? (
        <section className="favoritos-lista" aria-label="Outfits guardados como favoritos">
          {outfitsFavoritos.map((outfit) => (
            <article key={outfit.id} className="favorito-tarjeta tarjeta-editorial">
              <div className="favorito-cabecera">
                <div>
                  <h2 className="titulo-editorial favorito-titulo">{outfit.nombre}</h2>
                  {outfit.ocasion && (
                    <span className="favorito-ocasion">Ocasión: {outfit.ocasion}</span>
                  )}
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
          ))}
        </section>
      ) : (
        <section className="favoritos-vacio tarjeta-editorial">
          <span className="favoritos-vacio-icono" aria-hidden="true">
            ♡
          </span>
          <h2 className="titulo-editorial">Aún no tiene outfits favoritos</h2>
          <p>
            Puede guardar su primera combinación directamente desde la sección{' '}
            <strong>Outfit del día</strong> en la página de inicio.
          </p>
          <Link to="/" className="btn-primario">
            Ir a Inicio
          </Link>
        </section>
      )}
    </div>
  );
}

export default Favoritos;
