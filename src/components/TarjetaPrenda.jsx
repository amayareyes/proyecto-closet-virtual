import './TarjetaPrenda.css';

// Etiquetas legibles en español formal para cada categoría permitida
const ETIQUETAS_CATEGORIA = {
  tops: 'Tops',
  bottoms: 'Bottoms',
  vestidos: 'Vestidos',
  zapatos: 'Zapatos',
  accesorios: 'Accesorios',
};

// Símbolo visual discreto para tarjetas con color de relleno provisional
const ICONOS_CATEGORIA = {
  tops: '👚',
  bottoms: '👖',
  vestidos: '👗',
  zapatos: '👠',
  accesorios: '👜',
};

/**
 * Verifica si el valor de imagen corresponde a una URL o ruta gráfica válida.
 * @param {string} valor - Valor de la propiedad imagen.
 * @returns {boolean} Verdadero si es URL o data URI.
 */
function esUrlDeImagen(valor) {
  if (!valor || typeof valor !== 'string') return false;
  return (
    valor.startsWith('http://') ||
    valor.startsWith('https://') ||
    valor.startsWith('data:') ||
    valor.startsWith('/')
  );
}

/**
 * Tarjeta editorial con estética moodboard para mostrar una prenda individual.
 * Admite tanto URLs de imagen como colores de relleno provisionales.
 */
function TarjetaPrenda({ prenda, compacta = false }) {
  const { nombre, categoria, color, imagen, ocasion } = prenda;
  const esUrl = esUrlDeImagen(imagen);
  const etiquetaCategoria = ETIQUETAS_CATEGORIA[categoria] || categoria;
  const iconoCategoria = ICONOS_CATEGORIA[categoria] || '✦';

  return (
    <article className={`tarjeta-prenda ${compacta ? 'tarjeta-prenda--compacta' : ''}`}>
      {/* Marco visual estilo recorte de moodboard */}
      <div
        className="tarjeta-prenda-marco"
        style={!esUrl ? { backgroundColor: imagen || 'var(--color-rosa-suave)' } : undefined}
      >
        {/* Cinta decorativa superior estilo moodboard */}
        <span className="tarjeta-prenda-cinta" aria-hidden="true" />

        {esUrl ? (
          <img
            src={imagen}
            alt={nombre}
            className="tarjeta-prenda-imagen"
            loading="lazy"
          />
        ) : (
          <div className="tarjeta-prenda-muestra">
            <span className="tarjeta-prenda-icono" aria-hidden="true">
              {iconoCategoria}
            </span>
            <span className="tarjeta-prenda-muestra-texto">Muestra visual</span>
          </div>
        )}

        <span className="tarjeta-prenda-categoria">{etiquetaCategoria}</span>
      </div>

      {/* Ficha descriptiva de la prenda */}
      <div className="tarjeta-prenda-cuerpo">
        <h3 className="tarjeta-prenda-nombre">{nombre}</h3>

        <div className="tarjeta-prenda-metadatos">
          <span className="tarjeta-prenda-dato">
            <strong>Color:</strong> {color}
          </span>
          <span className="tarjeta-prenda-ocasion">{ocasion}</span>
        </div>
      </div>
    </article>
  );
}

export default TarjetaPrenda;
