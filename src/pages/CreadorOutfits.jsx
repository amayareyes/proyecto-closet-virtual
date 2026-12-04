import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Heart,
  Layers,
  Plus,
  Shuffle,
  Trash2,
  X,
} from 'lucide-react';
import { useCloset } from '../context/ClosetContext';
import PrendaVisual, {
  ETIQUETAS_CATEGORIA,
  IconoCategoria,
} from '../components/PrendaVisual';
import './CreadorOutfits.css';

// Categorías ordenadas para el selector y el lienzo collage
const CATEGORIAS_OUTFIT = [
  { id: 'tops', etiqueta: 'Tops' },
  { id: 'bottoms', etiqueta: 'Bottoms' },
  { id: 'vestidos', etiqueta: 'Vestidos' },
  { id: 'zapatos', etiqueta: 'Zapatos' },
  { id: 'accesorios', etiqueta: 'Accesorios' },
];

// Estado inicial del lienzo con una ranura por categoría
const LIENZO_INICIAL = {
  tops: null,
  bottoms: null,
  vestidos: null,
  zapatos: null,
  accesorios: null,
};

/**
 * Elige un elemento al azar de una lista dada.
 * @param {Array} lista - Arreglo de prendas candidatas.
 * @returns {Object|null} Prenda elegida o null si está vacía.
 */
function elegirPrendaAleatoria(lista) {
  if (!lista || lista.length === 0) return null;
  const indice = Math.floor(Math.random() * lista.length);
  return lista[indice];
}

/**
 * Construye una firma textual para comparar dos estados del lienzo y evitar repeticiones.
 * @param {Object} seleccion - Mapa de categoría a prenda seleccionada.
 * @returns {string} Firma única de los identificadores presentes.
 */
function obtenerFirmaLienzo(seleccion) {
  return CATEGORIAS_OUTFIT.map((cat) => `${cat.id}:${seleccion[cat.id]?.id || ''}`).join(
    '|'
  );
}

/**
 * Genera una combinación aleatoria coherente con una prenda por categoría.
 * @param {Array} prendas - Inventario completo disponible en ClosetContext.
 * @returns {Object} Nuevo mapa de prendas seleccionadas por categoría.
 */
function construirCombinacionAleatoria(prendas) {
  const nuevoLienzo = { ...LIENZO_INICIAL };
  if (!prendas || prendas.length === 0) return nuevoLienzo;

  const porCategoria = {
    tops: prendas.filter((p) => p.categoria === 'tops'),
    bottoms: prendas.filter((p) => p.categoria === 'bottoms'),
    vestidos: prendas.filter((p) => p.categoria === 'vestidos'),
    zapatos: prendas.filter((p) => p.categoria === 'zapatos'),
    accesorios: prendas.filter((p) => p.categoria === 'accesorios'),
  };

  const usarVestido =
    porCategoria.vestidos.length > 0 &&
    (Math.random() < 0.45 ||
      (porCategoria.tops.length === 0 && porCategoria.bottoms.length === 0));

  if (usarVestido) {
    nuevoLienzo.vestidos = elegirPrendaAleatoria(porCategoria.vestidos);
  } else {
    nuevoLienzo.tops = elegirPrendaAleatoria(porCategoria.tops);
    nuevoLienzo.bottoms = elegirPrendaAleatoria(porCategoria.bottoms);
  }

  nuevoLienzo.zapatos = elegirPrendaAleatoria(porCategoria.zapatos);
  nuevoLienzo.accesorios = elegirPrendaAleatoria(porCategoria.accesorios);

  const cantidadActual = Object.values(nuevoLienzo).filter(Boolean).length;
  if (cantidadActual < 2) {
    for (const categoria of CATEGORIAS_OUTFIT) {
      if (!nuevoLienzo[categoria.id] && porCategoria[categoria.id].length > 0) {
        nuevoLienzo[categoria.id] = elegirPrendaAleatoria(porCategoria[categoria.id]);
      }
    }
  }

  return nuevoLienzo;
}

/**
 * Determina la ocasión predominante de las prendas elegidas.
 * @param {Array} prendasElegidas - Arreglo de prendas seleccionadas en el lienzo.
 * @returns {string} Etiqueta de ocasión representativa.
 */
function obtenerOcasionPrincipal(prendasElegidas) {
  const frecuencias = {};
  for (const prenda of prendasElegidas) {
    if (prenda.ocasion) {
      frecuencias[prenda.ocasion] = (frecuencias[prenda.ocasion] || 0) + 1;
    }
  }
  const ordenada = Object.entries(frecuencias).sort((a, b) => b[1] - a[1]);
  return ordenada[0]?.[0] || 'Personalizado';
}

/**
 * Pantalla Creador de Outfits:
 * Lienzo collage al centro/principal, selector lateral en escritorio
 * y panel inferior deslizable en móvil. Mantiene validación y guardado actuales.
 */
function CreadorOutfits() {
  const { prendas, guardarOutfit, alternarFavorito } = useCloset();

  const [categoriaActiva, setCategoriaActiva] = useState('tops');
  const [seleccionPorCategoria, setSeleccionPorCategoria] = useState(LIENZO_INICIAL);
  const [nombreOutfit, setNombreOutfit] = useState('');
  const [errorValidacion, setErrorValidacion] = useState('');
  const [confirmacionGuardado, setConfirmacionGuardado] = useState(null);
  const [panelMovilAbierto, setPanelMovilAbierto] = useState(false);

  // Agrupa el inventario por categoría para consultar conteos y listados
  const prendasPorCategoria = useMemo(() => {
    const mapa = {
      tops: [],
      bottoms: [],
      vestidos: [],
      zapatos: [],
      accesorios: [],
    };
    for (const prenda of prendas) {
      if (mapa[prenda.categoria]) {
        mapa[prenda.categoria].push(prenda);
      }
    }
    return mapa;
  }, [prendas]);

  // Prendas actualmente colocadas en el lienzo collage
  const prendasEnLienzo = useMemo(
    () =>
      CATEGORIAS_OUTFIT.map((cat) => seleccionPorCategoria[cat.id]).filter(Boolean),
    [seleccionPorCategoria]
  );

  const prendasDeCategoriaActiva = prendasPorCategoria[categoriaActiva] || [];

  // Selecciona o retira una prenda de su categoría
  const manejarSeleccionPrenda = (prenda) => {
    setSeleccionPorCategoria((prev) => {
      const yaSeleccionada = prev[prenda.categoria]?.id === prenda.id;
      return {
        ...prev,
        [prenda.categoria]: yaSeleccionada ? null : prenda,
      };
    });
    setErrorValidacion('');
    setConfirmacionGuardado(null);
  };

  // Retira una prenda del lienzo
  const manejarQuitarDeLienzo = (categoriaId) => {
    setSeleccionPorCategoria((prev) => ({
      ...prev,
      [categoriaId]: null,
    }));
    setErrorValidacion('');
    setConfirmacionGuardado(null);
  };

  // Limpia todas las prendas del lienzo
  const manejarLimpiarLienzo = () => {
    setSeleccionPorCategoria(LIENZO_INICIAL);
    setErrorValidacion('');
    setConfirmacionGuardado(null);
  };

  // Genera una combinación aleatoria evitando repetir la actual
  const manejarCombinacionAleatoria = () => {
    if (prendas.length === 0) {
      setErrorValidacion('No tienes prendas en tu clóset todavía.');
      return;
    }

    setSeleccionPorCategoria((anterior) => {
      const firmaAnterior = obtenerFirmaLienzo(anterior);
      let candidato = construirCombinacionAleatoria(prendas);

      for (let intento = 0; intento < 8; intento += 1) {
        if (obtenerFirmaLienzo(candidato) !== firmaAnterior) {
          break;
        }
        candidato = construirCombinacionAleatoria(prendas);
      }

      return candidato;
    });

    setErrorValidacion('');
    setConfirmacionGuardado(null);
  };

  // Valida y guarda el outfit en favoritos
  const manejarGuardarOutfit = (evento) => {
    evento.preventDefault();
    const nombreLimpio = nombreOutfit.trim();

    if (prendasEnLienzo.length < 2) {
      setErrorValidacion('Elige al menos dos prendas para armar tu outfit.');
      setConfirmacionGuardado(null);
      return;
    }

    if (!nombreLimpio) {
      setErrorValidacion('Ponle un nombre a tu outfit antes de guardarlo.');
      setConfirmacionGuardado(null);
      return;
    }

    const outfitGuardado = guardarOutfit({
      nombre: nombreLimpio,
      prendas: prendasEnLienzo,
      ocasion: obtenerOcasionPrincipal(prendasEnLienzo),
    });

    alternarFavorito(outfitGuardado.id);

    setErrorValidacion('');
    setConfirmacionGuardado({
      id: outfitGuardado.id,
      nombre: outfitGuardado.nombre,
    });
    setNombreOutfit('');
  };

  return (
    <div className="creador-pagina">
      <header className="encabezado-seccion">
        <h1>
          Arma tu <span className="titulo-cursiva">outfit</span>
        </h1>
        <p>Combina tus prendas en el collage y guarda tus looks favoritos.</p>
      </header>

      <div className="creador-workspace">
        {/* Lienzo grande al centro / izquierda en escritorio */}
        <section
          className="creador-lienzo-panel tarjeta-editorial"
          aria-labelledby="titulo-lienzo-collage"
        >
          <div className="creador-panel-cabecera">
            <div>
              <h2 id="titulo-lienzo-collage" className="titulo-editorial creador-panel-titulo">
                Tu collage
              </h2>
              <p className="creador-panel-subtitulo">
                {prendasEnLienzo.length === 0
                  ? 'Elige al menos dos prendas para empezar.'
                  : `${prendasEnLienzo.length} ${
                      prendasEnLienzo.length === 1 ? 'prenda elegida' : 'prendas elegidas'
                    }`}
              </p>
            </div>

            <div className="creador-lienzo-acciones">
              <button
                type="button"
                className="btn-secundario creador-btn-accion"
                onClick={manejarCombinacionAleatoria}
              >
                <Shuffle size={15} strokeWidth={2} aria-hidden="true" />
                <span>Sorpréndeme</span>
              </button>

              {prendasEnLienzo.length > 0 && (
                <button
                  type="button"
                  className="creador-btn-limpiar"
                  onClick={manejarLimpiarLienzo}
                  aria-label="Limpiar lienzo"
                >
                  <Trash2 size={15} strokeWidth={1.9} aria-hidden="true" />
                  <span>Limpiar</span>
                </button>
              )}
            </div>
          </div>

          {/* Botón rápido visible en móvil para abrir el panel inferior deslizable */}
          <button
            type="button"
            className="creador-btn-abrir-movil"
            onClick={() => setPanelMovilAbierto(true)}
          >
            <Plus size={16} strokeWidth={2.2} aria-hidden="true" />
            <span>Elegir prendas de tu clóset</span>
          </button>

          {/* Área principal del collage */}
          <div className="creador-collage" aria-label="Prendas elegidas en el collage">
            {prendasEnLienzo.length > 0 ? (
              <div className="creador-collage-grid">
                {CATEGORIAS_OUTFIT.map((categoria) => {
                  const prenda = seleccionPorCategoria[categoria.id];
                  if (!prenda) return null;

                  return (
                    <article
                      key={categoria.id}
                      className={`collage-card collage-card--${categoria.id}`}
                    >
                      <button
                        type="button"
                        className="collage-card-quitar"
                        onClick={() => manejarQuitarDeLienzo(categoria.id)}
                        aria-label={`Quitar ${prenda.nombre}`}
                      >
                        <X size={14} strokeWidth={2.2} aria-hidden="true" />
                      </button>

                      <div className="collage-card-marco">
                        <PrendaVisual prenda={prenda} iconoSize={30} />
                        <span className="collage-card-categoria">
                          {categoria.etiqueta}
                        </span>
                      </div>

                      <div className="collage-card-cuerpo">
                        <h3 className="collage-card-nombre">{prenda.nombre}</h3>
                        <span className="collage-card-meta">
                          {prenda.color} · {prenda.ocasion}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="creador-collage-vacio">
                <span className="creador-collage-vacio-icono" aria-hidden="true">
                  <Layers size={28} strokeWidth={1.7} />
                </span>
                <h3 className="titulo-editorial">Tu lienzo está vacío</h3>
                <p>
                  Elige piezas desde el selector o toca <strong>Sorpréndeme</strong>{' '}
                  para ver una idea al instante.
                </p>
              </div>
            )}
          </div>

          {/* Formulario para nombrar y guardar el outfit */}
          <form className="creador-formulario" onSubmit={manejarGuardarOutfit} noValidate>
            <div className="creador-campo-grupo">
              <label htmlFor="nombre-outfit" className="creador-etiqueta">
                Nombre de tu outfit
              </label>

              <div className="creador-fila-guardar">
                <input
                  id="nombre-outfit"
                  type="text"
                  className="creador-input"
                  value={nombreOutfit}
                  onChange={(e) => {
                    setNombreOutfit(e.target.value);
                    if (errorValidacion) setErrorValidacion('');
                  }}
                  placeholder="Ej. Look rosa de fin de semana"
                  maxLength={80}
                />

                <button type="submit" className="btn-primario">
                  <Heart size={16} strokeWidth={2} aria-hidden="true" />
                  <span>Guardar</span>
                </button>
              </div>
            </div>

            {errorValidacion && (
              <div className="creador-alerta creador-alerta--error" role="alert">
                <span>{errorValidacion}</span>
              </div>
            )}

            {confirmacionGuardado && (
              <div className="creador-alerta creador-alerta--exito" role="status">
                <span>
                  <Check size={16} strokeWidth={2.2} aria-hidden="true" /> Guardado:{' '}
                  <strong>{confirmacionGuardado.nombre}</strong>
                </span>
                <Link to="/favoritos" className="creador-enlace-favoritos">
                  <span>Ver favoritos</span>
                  <ArrowRight size={14} strokeWidth={2.1} aria-hidden="true" />
                </Link>
              </div>
            )}
          </form>
        </section>

        {/* Backdrop en móvil cuando el panel inferior deslizable está abierto */}
        {panelMovilAbierto && (
          <div
            className="creador-panel-backdrop"
            onClick={() => setPanelMovilAbierto(false)}
            aria-hidden="true"
          />
        )}

        {/* Panel lateral en escritorio / panel inferior deslizable en móvil */}
        <aside
          className={`creador-selector tarjeta-editorial ${
            panelMovilAbierto ? 'abierto' : ''
          }`}
          aria-labelledby="titulo-selector-prendas"
        >
          <div className="creador-sheet-manija" aria-hidden="true" />

          <div className="creador-panel-cabecera">
            <div>
              <h2 id="titulo-selector-prendas" className="titulo-editorial creador-panel-titulo">
                Tus prendas
              </h2>
              <p className="creador-panel-subtitulo">
                Toca una prenda para ponerla o quitarla.
              </p>
            </div>

            <button
              type="button"
              className="creador-sheet-cerrar"
              onClick={() => setPanelMovilAbierto(false)}
              aria-label="Cerrar selector de prendas"
            >
              <X size={18} strokeWidth={2} />
            </button>
          </div>

          {/* Pestañas de categoría */}
          <div
            className="creador-categorias"
            role="tablist"
            aria-label="Categorías de prendas"
          >
            {CATEGORIAS_OUTFIT.map((categoria) => {
              const totalCategoria = prendasPorCategoria[categoria.id]?.length || 0;
              const tieneSeleccion = Boolean(seleccionPorCategoria[categoria.id]);
              const estaActiva = categoriaActiva === categoria.id;

              return (
                <button
                  key={categoria.id}
                  type="button"
                  role="tab"
                  aria-selected={estaActiva}
                  className={`creador-chip ${estaActiva ? 'activo' : ''}`}
                  onClick={() => setCategoriaActiva(categoria.id)}
                >
                  {tieneSeleccion && (
                    <span
                      className="creador-chip-marca"
                      title="Categoría seleccionada"
                      aria-hidden="true"
                    />
                  )}
                  <IconoCategoria categoria={categoria.id} size={14} />
                  <span>{categoria.etiqueta}</span>
                  <span className="creador-chip-cantidad">{totalCategoria}</span>
                </button>
              );
            })}
          </div>

          {/* Lista de prendas de la categoría activa */}
          <div
            className="creador-selector-scroll"
            role="tabpanel"
            aria-label={`Prendas de ${ETIQUETAS_CATEGORIA[categoriaActiva] || categoriaActiva}`}
          >
            {prendasDeCategoriaActiva.length > 0 ? (
              <div className="creador-catalogo-grid">
                {prendasDeCategoriaActiva.map((prenda) => {
                  const estaElegida =
                    seleccionPorCategoria[prenda.categoria]?.id === prenda.id;

                  return (
                    <button
                      key={prenda.id}
                      type="button"
                      className={`creador-prenda-opcion ${
                        estaElegida ? 'seleccionada' : ''
                      }`}
                      onClick={() => manejarSeleccionPrenda(prenda)}
                      aria-pressed={estaElegida}
                    >
                      <div className="creador-prenda-marco">
                        <PrendaVisual prenda={prenda} iconoSize={24} />
                        {estaElegida && (
                          <span className="creador-prenda-badge-elegida" aria-label="Elegida">
                            <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                          </span>
                        )}
                      </div>

                      <div className="creador-prenda-info">
                        <span className="creador-prenda-nombre">{prenda.nombre}</span>
                        <span className="creador-prenda-detalle">{prenda.color}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="creador-catalogo-vacio">
                <p>No tienes prendas en esta categoría.</p>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default CreadorOutfits;
