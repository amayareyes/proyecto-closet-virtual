import { Heart } from 'lucide-react';
import PrendaVisual, { ETIQUETAS_CATEGORIA } from './PrendaVisual';
import './TarjetaPrenda.css';

/**
 * Tarjeta editorial de prenda en proporción 4:5 (por defecto) o compacta.
 * Incluye botón de favorito sobre la imagen y apertura opcional de detalle en modal.
 */
function TarjetaPrenda({
  prenda,
  compacta = false,
  esFavorita = false,
  onAlternarFavorito,
  onClick,
}) {
  const { nombre, categoria, color, ocasion } = prenda;
  const etiquetaCategoria = ETIQUETAS_CATEGORIA[categoria] || categoria;

  const manejarKeyDown = (evento) => {
    if (!onClick) return;
    if (evento.key === 'Enter' || evento.key === ' ') {
      evento.preventDefault();
      onClick(prenda);
    }
  };

  return (
    <article
      className={`tarjeta-prenda ${compacta ? 'tarjeta-prenda--compacta' : ''} ${
        onClick ? 'tarjeta-prenda--interactiva' : ''
      }`}
      onClick={onClick ? () => onClick(prenda) : undefined}
      onKeyDown={manejarKeyDown}
      tabIndex={onClick ? 0 : undefined}
      role={onClick ? 'button' : undefined}
      aria-label={onClick ? `Ver detalles de ${nombre}` : undefined}
    >
      {/* Marco fotográfico en proporción 4:5 */}
      <div className="tarjeta-prenda-marco">
        <PrendaVisual prenda={prenda} iconoSize={compacta ? 26 : 34} />

        <span className="tarjeta-prenda-categoria">{etiquetaCategoria}</span>

        {onAlternarFavorito && (
          <button
            type="button"
            className={`tarjeta-prenda-fav ${esFavorita ? 'activa' : ''}`}
            onClick={(evento) => {
              evento.stopPropagation();
              onAlternarFavorito(prenda.id);
            }}
            aria-label={
              esFavorita
                ? `Quitar ${nombre} de favoritos`
                : `Marcar ${nombre} como favorita`
            }
            aria-pressed={esFavorita}
          >
            <Heart
              size={16}
              strokeWidth={2}
              fill={esFavorita ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      {/* Información breve de la prenda */}
      <div className="tarjeta-prenda-cuerpo">
        <h3 className="tarjeta-prenda-nombre">{nombre}</h3>

        <div className="tarjeta-prenda-metadatos">
          <span className="tarjeta-prenda-color">{color}</span>
          {ocasion && <span className="tarjeta-prenda-ocasion">{ocasion}</span>}
        </div>
      </div>
    </article>
  );
}

export default TarjetaPrenda;
