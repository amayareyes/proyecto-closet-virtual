import {
  Footprints,
  Layers,
  Shirt,
  ShoppingBag,
  Sparkles,
  Tag,
} from 'lucide-react';
import './PrendaVisual.css';

// Etiquetas legibles en español para cada categoría del clóset
export const ETIQUETAS_CATEGORIA = {
  tops: 'Tops',
  bottoms: 'Bottoms',
  vestidos: 'Vestidos',
  zapatos: 'Zapatos',
  accesorios: 'Accesorios',
};

// Gradientes suaves de respaldo según categoría cuando la prenda no tiene foto real
const FONDOS_RESPALDO = {
  tops: '#F8EDE3',
  bottoms: '#E8D5F2',
  vestidos: '#F3C9D3',
  zapatos: '#F0DEC2',
  accesorios: '#F7D6E0',
};

/**
 * Verifica si la cadena de imagen corresponde a una URL o ruta gráfica válida.
 * @param {string} valor - Valor almacenado en la propiedad imagen de la prenda.
 * @returns {boolean} Verdadero si es URL o data URI.
 */
export function esUrlDeImagen(valor) {
  if (!valor || typeof valor !== 'string') return false;
  return (
    valor.startsWith('http://') ||
    valor.startsWith('https://') ||
    valor.startsWith('data:') ||
    valor.startsWith('/')
  );
}

/**
 * Renderiza el ícono SVG de lucide-react correspondiente a cada categoría.
 * @param {Object} props - Propiedades del componente.
 * @param {string} props.categoria - Categoría de la prenda.
 * @param {number} [props.size=28] - Tamaño del ícono en píxeles.
 * @param {string} [props.className=''] - Clases CSS adicionales.
 */
export function IconoCategoria({ categoria, size = 28, className = '' }) {
  const propsComunes = {
    size,
    strokeWidth: 1.65,
    className,
    'aria-hidden': true,
  };

  switch (categoria) {
    case 'tops':
      return <Shirt {...propsComunes} />;
    case 'bottoms':
      return <Layers {...propsComunes} />;
    case 'vestidos':
      return <Sparkles {...propsComunes} />;
    case 'zapatos':
      return <Footprints {...propsComunes} />;
    case 'accesorios':
      return <ShoppingBag {...propsComunes} />;
    default:
      return <Tag {...propsComunes} />;
  }
}

/**
 * Muestra la fotografía de una prenda o, si no tiene imagen válida,
 * un fondo degradado elegante con el ícono SVG de su categoría.
 * @param {Object} props - Propiedades del componente.
 * @param {Object} props.prenda - Objeto prenda con imagen, nombre y categoria.
 * @param {number} [props.iconoSize=34] - Tamaño del ícono de categoría.
 * @param {string} [props.className=''] - Clase CSS extra para el contenedor.
 */
function PrendaVisual({ prenda, iconoSize = 34, className = '' }) {
  const esUrl = esUrlDeImagen(prenda?.imagen);
  const colorBase =
    (!esUrl && prenda?.imagen) || FONDOS_RESPALDO[prenda?.categoria] || '#F3C9D3';

  if (esUrl) {
    return (
      <div className={`prenda-visual ${className}`}>
        <img
          src={prenda.imagen}
          alt={prenda.nombre}
          className="prenda-visual-img"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`prenda-visual prenda-visual--degradado ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 28% 22%, rgba(255, 255, 255, 0.72) 0%, transparent 55%), linear-gradient(145deg, ${colorBase} 0%, rgba(243, 201, 211, 0.85) 68%, rgba(226, 106, 141, 0.34) 100%)`,
      }}
    >
      <span className="prenda-visual-medallon">
        <IconoCategoria categoria={prenda?.categoria} size={iconoSize} />
      </span>
    </div>
  );
}

export default PrendaVisual;
