import { useEffect, useMemo, useState } from 'react';
import { Heart, Search, Shirt, Sparkles, X } from 'lucide-react';
import { useCloset } from '../context/ClosetContext';
import TarjetaPrenda from '../components/TarjetaPrenda';
import PrendaVisual, { ETIQUETAS_CATEGORIA } from '../components/PrendaVisual';
import './MiCloset.css';

// Clave local para conservar las prendas favoritas sin modificar ClosetContext
const STORAGE_PRENDAS_FAVORITAS = 'closet_virtual_prendas_favoritas';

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
 * Lee desde localStorage los IDs de prendas marcadas como favoritas.
 * @returns {Array<number|string>} Lista de identificadores favoritos.
 */
function leerPrendasFavoritas() {
  try {
    const guardado = localStorage.getItem(STORAGE_PRENDAS_FAVORITAS);
    return guardado ? JSON.parse(guardado) : [];
  } catch {
    return [];
  }
}

/**
 * Página Mi Clóset: búsqueda por nombre, chips con contador por categoría,
 * cuadrícula masonry con tarjetas 4:5, botón de favorito sobre la imagen y modal de detalle.
 */
function MiCloset() {
  const { prendas } = useCloset();
  const [categoriaActiva, setCategoriaActiva] = useState('todas');
  const [busqueda, setBusqueda] = useState('');
  const [prendaModal, setPrendaModal] = useState(null);
  const [prendasFavoritas, setPrendasFavoritas] = useState(leerPrendasFavoritas);

  // Sincronización de prendas favoritas en localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_PRENDAS_FAVORITAS,
        JSON.stringify(prendasFavoritas)
      );
    } catch {
      // Ignorar errores de almacenamiento privado
    }
  }, [prendasFavoritas]);

  // Cierra el modal al presionar Escape
  useEffect(() => {
    if (!prendaModal) return undefined;
    const manejarTecla = (evento) => {
      if (evento.key === 'Escape') {
        setPrendaModal(null);
      }
    };
    window.addEventListener('keydown', manejarTecla);
    return () => window.removeEventListener('keydown', manejarTecla);
  }, [prendaModal]);

  // Conteo por categoría para los chips de filtro
  const conteosPorCategoria = useMemo(() => {
    const conteos = {
      todas: prendas.length,
      tops: 0,
      bottoms: 0,
      vestidos: 0,
      zapatos: 0,
      accesorios: 0,
    };

    for (const prenda of prendas) {
      if (conteos[prenda.categoria] !== undefined) {
        conteos[prenda.categoria] += 1;
      }
    }

    return conteos;
  }, [prendas]);

  // Filtrado combinado por categoría y búsqueda por nombre
  const prendasFiltradas = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    return prendas.filter((prenda) => {
      const coincideCategoria =
        categoriaActiva === 'todas' || prenda.categoria === categoriaActiva;
      const coincideNombre =
        !termino || prenda.nombre.toLowerCase().includes(termino);
      return coincideCategoria && coincideNombre;
    });
  }, [prendas, categoriaActiva, busqueda]);

  const alternarPrendaFavorita = (prendaId) => {
    setPrendasFavoritas((prev) =>
      prev.includes(prendaId)
        ? prev.filter((id) => id !== prendaId)
        : [...prev, prendaId]
    );
  };

  return (
    <div className="closet-pagina">
      <header className="encabezado-seccion">
        <h1>
          Tu <span className="titulo-cursiva">clóset</span>
        </h1>
        <p>Busca por nombre, filtra por categoría o toca una prenda para verla de cerca.</p>
      </header>

      {/* Barra de búsqueda por nombre */}
      <div className="closet-controles">
        <div className="closet-buscador">
          <Search
            size={18}
            strokeWidth={1.9}
            className="closet-buscador-icono"
            aria-hidden="true"
          />
          <input
            type="search"
            value={busqueda}
            onChange={(evento) => setBusqueda(evento.target.value)}
            placeholder="Buscar prenda por nombre..."
            aria-label="Buscar prenda por nombre"
            className="closet-buscador-input"
          />
          {busqueda && (
            <button
              type="button"
              className="closet-buscador-limpiar"
              onClick={() => setBusqueda('')}
              aria-label="Limpiar búsqueda"
            >
              <X size={16} strokeWidth={2} />
            </button>
          )}
        </div>

        {/* Chips de categoría con contador de prendas */}
        <div
          className="closet-filtros"
          role="group"
          aria-label="Filtrar prendas por categoría"
        >
          {FILTROS_CATEGORIA.map((filtro) => {
            const total = conteosPorCategoria[filtro.id] || 0;
            const activo = categoriaActiva === filtro.id;
            return (
              <button
                key={filtro.id}
                type="button"
                className={`closet-filtro-btn ${activo ? 'activo' : ''}`}
                onClick={() => setCategoriaActiva(filtro.id)}
              >
                <span>{filtro.etiqueta}</span>
                <span className="closet-filtro-conteo">{total}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cuadrícula masonry con tarjetas de proporción 4:5 */}
      {prendasFiltradas.length > 0 ? (
        <section className="closet-masonry" aria-label="Prendas de tu clóset">
          {prendasFiltradas.map((prenda) => (
            <div key={prenda.id} className="closet-masonry-item">
              <TarjetaPrenda
                prenda={prenda}
                esFavorita={prendasFavoritas.includes(prenda.id)}
                onAlternarFavorito={alternarPrendaFavorita}
                onClick={setPrendaModal}
              />
            </div>
          ))}
        </section>
      ) : (
        <div className="closet-vacio tarjeta-editorial">
          <span className="closet-vacio-icono" aria-hidden="true">
            <Shirt size={26} strokeWidth={1.7} />
          </span>
          <h2 className="titulo-editorial">No encontramos prendas</h2>
          <p>Prueba con otro nombre o cambia de categoría.</p>
        </div>
      )}

      {/* Modal de detalle de la prenda */}
      {prendaModal && (
        <div
          className="closet-modal-backdrop"
          onClick={() => setPrendaModal(null)}
          role="presentation"
        >
          <div
            className="closet-modal tarjeta-editorial"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-prenda-titulo"
            onClick={(evento) => evento.stopPropagation()}
          >
            <button
              type="button"
              className="closet-modal-cerrar"
              onClick={() => setPrendaModal(null)}
              aria-label="Cerrar detalle de la prenda"
            >
              <X size={18} strokeWidth={2} />
            </button>

            <div className="closet-modal-visual">
              <PrendaVisual prenda={prendaModal} iconoSize={48} />
            </div>

            <div className="closet-modal-info">
              <span className="closet-modal-categoria">
                {ETIQUETAS_CATEGORIA[prendaModal.categoria] || prendaModal.categoria}
              </span>

              <h2 id="modal-prenda-titulo" className="titulo-editorial closet-modal-titulo">
                {prendaModal.nombre}
              </h2>

              <dl className="closet-modal-detalles">
                <div className="closet-modal-dato">
                  <dt>Color</dt>
                  <dd>{prendaModal.color}</dd>
                </div>
                <div className="closet-modal-dato">
                  <dt>Ocasión</dt>
                  <dd>
                    <span className="closet-modal-ocasion">
                      <Sparkles size={13} strokeWidth={2} aria-hidden="true" />
                      {prendaModal.ocasion}
                    </span>
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                className={
                  prendasFavoritas.includes(prendaModal.id)
                    ? 'btn-primario'
                    : 'btn-secundario'
                }
                onClick={() => alternarPrendaFavorita(prendaModal.id)}
              >
                <Heart
                  size={16}
                  strokeWidth={2}
                  fill={prendasFavoritas.includes(prendaModal.id) ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                <span>
                  {prendasFavoritas.includes(prendaModal.id)
                    ? 'En tus favoritos'
                    : 'Marcar como favorita'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MiCloset;
