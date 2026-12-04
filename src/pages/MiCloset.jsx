import { useMemo, useState } from 'react';
import { useCloset } from '../context/ClosetContext';
import TarjetaPrenda from '../components/TarjetaPrenda';
import './MiCloset.css';

// Opciones de filtrado por categoría
const FILTROS_CATEGORIA = [
  { id: 'todas', etiqueta: 'Todas' },
  { id: 'tops', etiqueta: 'Tops' },
  { id: 'bottoms', etiqueta: 'Bottoms' },
  { id: 'vestidos', etiqueta: 'Vestidos' },
  { id: 'zapatos', etiqueta: 'Zapatos' },
  { id: 'accesorios', etiqueta: 'Accesorios' },
];

/**
 * Página Mi Clóset: exhibe el inventario de prendas en una cuadrícula tipo moodboard
 * con controles de filtrado por categoría.
 */
function MiCloset() {
  const { prendas } = useCloset();
  const [categoriaActiva, setCategoriaActiva] = useState('todas');

  const prendasFiltradas = useMemo(() => {
    if (categoriaActiva === 'todas') return prendas;
    return prendas.filter((prenda) => prenda.categoria === categoriaActiva);
  }, [prendas, categoriaActiva]);

  return (
    <div className="closet-pagina">
      <header className="encabezado-seccion">
        <span className="detalle-script">Tablero de prendas</span>
        <h1>Mi Clóset</h1>
        <p>
          Explore su colección personal y filtre por categoría para visualizar cada pieza
          con mayor comodidad.
        </p>
      </header>

      {/* Barra de filtros por categoría */}
      <div className="closet-filtros" role="group" aria-label="Filtrar prendas por categoría">
        {FILTROS_CATEGORIA.map((filtro) => (
          <button
            key={filtro.id}
            type="button"
            className={`closet-filtro-btn ${
              categoriaActiva === filtro.id ? 'activo' : ''
            }`}
            onClick={() => setCategoriaActiva(filtro.id)}
          >
            {filtro.etiqueta}
          </button>
        ))}
      </div>

      {/* Resumen numérico del filtro actual */}
      <p className="closet-contador">
        Mostrando <strong>{prendasFiltradas.length}</strong>{' '}
        {prendasFiltradas.length === 1 ? 'prenda' : 'prendas'}
      </p>

      {/* Cuadrícula editorial tipo moodboard */}
      {prendasFiltradas.length > 0 ? (
        <section className="closet-moodboard-grid" aria-label="Listado de prendas">
          {prendasFiltradas.map((prenda) => (
            <TarjetaPrenda key={prenda.id} prenda={prenda} />
          ))}
        </section>
      ) : (
        <div className="closet-vacio tarjeta-editorial">
          <p className="detalle-script">Sin resultados</p>
          <p>No se encontraron prendas registradas en esta categoría.</p>
        </div>
      )}
    </div>
  );
}

export default MiCloset;
