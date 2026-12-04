import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCloset } from '../context/ClosetContext';
import './CreadorOutfits.css';

// Categorías ordenadas para el selector y la disposición en el lienzo moodboard
const CATEGORIAS_OUTFIT = [
  { id: 'tops', etiqueta: 'Tops', icono: '👚' },
  { id: 'bottoms', etiqueta: 'Bottoms', icono: '👖' },
  { id: 'vestidos', etiqueta: 'Vestidos', icono: '👗' },
  { id: 'zapatos', etiqueta: 'Zapatos', icono: '👠' },
  { id: 'accesorios', etiqueta: 'Accesorios', icono: '👜' },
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
 * Verifica si la cadena de imagen corresponde a una URL o ruta gráfica válida.
 * @param {string} valor - Valor almacenado en la propiedad imagen de la prenda.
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
 * Elige un elemento al azar de una lista dada.
 * @param {Array} lista - Arreglo de prendas candidatas.
 * @returns {Object|null} Prenda elegida o null si la lista está vacía.
 */
function elegirPrendaAleatoria(lista) {
  if (!lista || lista.length === 0) return null;
  const indice = Math.floor(Math.random() * lista.length);
  return lista[indice];
}

/**
 * Construye una firma textual para comparar dos estados del lienzo y evitar repeticiones.
 * @param {Object} seleccion - Mapa de categoría a prenda seleccionada.
 * @returns {string} Firma única de los identificadores presentes en el lienzo.
 */
function obtenerFirmaLienzo(seleccion) {
  return CATEGORIAS_OUTFIT.map((cat) => `${cat.id}:${seleccion[cat.id]?.id || ''}`).join('|');
}

/**
 * Genera una combinación aleatoria coherente con una prenda por categoría:
 * alterna entre vestido o conjunto (top + bottom), sumando zapatos y accesorios si existen.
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

  // Respaldo: si faltaron piezas para alcanzar al menos 2 prendas, completar con otras categorías disponibles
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
 * Determina la ocasión predominante de las prendas elegidas para enriquecer el outfit guardado.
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
 * Permite explorar prendas por categoría, componer un outfit en un lienzo tipo moodboard,
 * generar combinaciones aleatorias y guardar el conjunto en Favoritos.
 */
function CreadorOutfits() {
  const { prendas, guardarOutfit, alternarFavorito } = useCloset();

  const [categoriaActiva, setCategoriaActiva] = useState('tops');
  const [seleccionPorCategoria, setSeleccionPorCategoria] = useState(LIENZO_INICIAL);
  const [nombreOutfit, setNombreOutfit] = useState('');
  const [errorValidacion, setErrorValidacion] = useState('');
  const [confirmacionGuardado, setConfirmacionGuardado] = useState(null);

  // Agrupa el inventario por categoría para consultar conteos y listados de forma eficiente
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

  // Prendas actualmente colocadas en el lienzo en orden editorial
  const prendasEnLienzo = useMemo(
    () =>
      CATEGORIAS_OUTFIT.map((cat) => seleccionPorCategoria[cat.id]).filter(Boolean),
    [seleccionPorCategoria]
  );

  const prendasDeCategoriaActiva = prendasPorCategoria[categoriaActiva] || [];

  /**
   * Selecciona una prenda para su categoría o la retira si ya estaba elegida.
   */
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

  /**
   * Retira del lienzo la prenda asignada a la categoría indicada.
   */
  const manejarQuitarDeLienzo = (categoriaId) => {
    setSeleccionPorCategoria((prev) => ({
      ...prev,
      [categoriaId]: null,
    }));
    setErrorValidacion('');
    setConfirmacionGuardado(null);
  };

  /**
   * Limpia todas las prendas seleccionadas en el lienzo.
   */
  const manejarLimpiarLienzo = () => {
    setSeleccionPorCategoria(LIENZO_INICIAL);
    setErrorValidacion('');
    setConfirmacionGuardado(null);
  };

  /**
   * Rellena el lienzo automáticamente con una combinación aleatoria distinta a la actual cuando sea posible.
   */
  const manejarCombinacionAleatoria = () => {
    if (prendas.length === 0) {
      setErrorValidacion(
        'No se encontraron prendas disponibles en su clóset para generar una combinación.'
      );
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

  /**
   * Valida los requisitos del outfit y lo almacena mediante guardarOutfit y alternarFavorito.
   */
  const manejarGuardarOutfit = (evento) => {
    evento.preventDefault();
    const nombreLimpio = nombreOutfit.trim();

    if (prendasEnLienzo.length < 2) {
      setErrorValidacion(
        'Por favor, seleccione al menos dos prendas para conformar su outfit antes de guardarlo.'
      );
      setConfirmacionGuardado(null);
      return;
    }

    if (!nombreLimpio) {
      setErrorValidacion(
        'Por favor, ingrese un nombre obligatorio para identificar su outfit.'
      );
      setConfirmacionGuardado(null);
      return;
    }

    const outfitGuardado = guardarOutfit({
      nombre: nombreLimpio,
      prendas: prendasEnLienzo,
      ocasion: obtenerOcasionPrincipal(prendasEnLienzo),
    });

    // Marca el conjunto creado como favorito para que aparezca de inmediato en la sección Favoritos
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
      {/* Encabezado editorial de la sección */}
      <header className="encabezado-seccion">
        <span className="detalle-script">Estudio de combinaciones</span>
        <h1>Creador de Outfits</h1>
        <p>
          Seleccione hasta una prenda por categoría, visualice su composición en el
          lienzo tipo moodboard y conserve sus conjuntos favoritos.
        </p>
      </header>

      <div className="creador-workspace">
        {/* Columna izquierda: Selector de prendas por categoría */}
        <section
          className="creador-selector tarjeta-editorial"
          aria-labelledby="titulo-selector-prendas"
        >
          <div className="creador-panel-cabecera">
            <div>
              <h2 id="titulo-selector-prendas" className="titulo-editorial creador-panel-titulo">
                Selector de prendas
              </h2>
              <p className="creador-panel-subtitulo">
                Explore cada categoría y elija una pieza para añadirla al lienzo.
              </p>
            </div>
          </div>

          {/* Chips / pestañas para cambiar entre categorías */}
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
                      title="Categoría con prenda elegida"
                      aria-hidden="true"
                    />
                  )}
                  <span>{categoria.etiqueta}</span>
                  <span className="creador-chip-cantidad">{totalCategoria}</span>
                </button>
              );
            })}
          </div>

          {/* Listado de prendas de la categoría activa */}
          <div role="tabpanel" aria-label={`Prendas de la categoría ${categoriaActiva}`}>
            {prendasDeCategoriaActiva.length > 0 ? (
              <div className="creador-catalogo-grid">
                {prendasDeCategoriaActiva.map((prenda) => {
                  const estaElegida =
                    seleccionPorCategoria[prenda.categoria]?.id === prenda.id;
                  const esUrl = esUrlDeImagen(prenda.imagen);
                  const infoCategoria = CATEGORIAS_OUTFIT.find(
                    (c) => c.id === prenda.categoria
                  );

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
                      <div
                        className="creador-prenda-marco"
                        style={
                          !esUrl
                            ? { backgroundColor: prenda.imagen || 'var(--color-rosa-suave)' }
                            : undefined
                        }
                      >
                        {esUrl ? (
                          <img
                            src={prenda.imagen}
                            alt={prenda.nombre}
                            className="creador-prenda-imagen"
                            loading="lazy"
                          />
                        ) : (
                          <span className="creador-prenda-icono" aria-hidden="true">
                            {infoCategoria?.icono || '✦'}
                          </span>
                        )}

                        {estaElegida && (
                          <span className="creador-prenda-badge-elegida">Elegida</span>
                        )}
                      </div>

                      <div className="creador-prenda-info">
                        <span className="creador-prenda-nombre">{prenda.nombre}</span>
                        <span className="creador-prenda-detalle">
                          {prenda.color} · {prenda.ocasion}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="creador-catalogo-vacio">
                <p>No hay prendas registradas actualmente en esta categoría.</p>
              </div>
            )}
          </div>
        </section>

        {/* Columna derecha: Lienzo moodboard y formulario de guardado */}
        <section
          className="creador-lienzo-panel tarjeta-editorial"
          aria-labelledby="titulo-lienzo-moodboard"
        >
          <div className="creador-panel-cabecera">
            <div>
              <h2 id="titulo-lienzo-moodboard" className="titulo-editorial creador-panel-titulo">
                Lienzo moodboard
              </h2>
              <p className="creador-panel-subtitulo">
                Una prenda por categoría para visualizar su combinación.
              </p>
            </div>

            <div className="creador-lienzo-acciones">
              <span className="creador-contador-piezas">
                {prendasEnLienzo.length}{' '}
                {prendasEnLienzo.length === 1 ? 'prenda' : 'prendas'}
              </span>

              <button
                type="button"
                className="btn-secundario"
                onClick={manejarCombinacionAleatoria}
              >
                ✦ Combinación aleatoria
              </button>

              {prendasEnLienzo.length > 0 && (
                <button
                  type="button"
                  className="creador-btn-limpiar"
                  onClick={manejarLimpiarLienzo}
                >
                  Limpiar lienzo
                </button>
              )}
            </div>
          </div>

          {/* Tablero visual con tarjetas inclinadas y sombra rosada */}
          <div className="creador-moodboard" aria-label="Prendas elegidas en el lienzo">
            {prendasEnLienzo.length > 0 ? (
              <div className="creador-moodboard-grid">
                {CATEGORIAS_OUTFIT.map((categoria) => {
                  const prenda = seleccionPorCategoria[categoria.id];
                  if (!prenda) return null;

                  const esUrl = esUrlDeImagen(prenda.imagen);

                  return (
                    <article
                      key={categoria.id}
                      className={`moodboard-pieza moodboard-pieza--${categoria.id}`}
                    >
                      <span className="moodboard-pieza-cinta" aria-hidden="true" />

                      <button
                        type="button"
                        className="moodboard-btn-quitar"
                        onClick={() => manejarQuitarDeLienzo(categoria.id)}
                        aria-label={`Quitar ${prenda.nombre} del lienzo`}
                      >
                        ✕ Quitar
                      </button>

                      <div
                        className="moodboard-pieza-marco"
                        style={
                          !esUrl
                            ? { backgroundColor: prenda.imagen || 'var(--color-rosa-suave)' }
                            : undefined
                        }
                      >
                        {esUrl ? (
                          <img
                            src={prenda.imagen}
                            alt={prenda.nombre}
                            className="moodboard-pieza-imagen"
                            loading="lazy"
                          />
                        ) : (
                          <span className="creador-prenda-icono" aria-hidden="true">
                            {categoria.icono}
                          </span>
                        )}

                        <span className="moodboard-pieza-categoria">
                          {categoria.etiqueta}
                        </span>
                      </div>

                      <div className="moodboard-pieza-cuerpo">
                        <h3 className="moodboard-pieza-nombre">{prenda.nombre}</h3>
                        <span className="moodboard-pieza-meta">
                          {prenda.color} · {prenda.ocasion}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="creador-moodboard-vacio">
                <span className="detalle-script">Su tablero está listo</span>
                <p>
                  Seleccione prendas desde el panel de categorías o pulse{' '}
                  <strong>Combinación aleatoria</strong> para rellenar el lienzo
                  automáticamente.
                </p>
              </div>
            )}
          </div>

          {/* Formulario para nombrar y guardar el outfit */}
          <form className="creador-formulario" onSubmit={manejarGuardarOutfit} noValidate>
            <div className="creador-campo-grupo">
              <label htmlFor="nombre-outfit" className="creador-etiqueta">
                Nombre del outfit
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
                  placeholder="Ej. Conjunto romántico de tarde"
                  maxLength={80}
                />

                <button type="submit" className="btn-primario">
                  Guardar outfit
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
                  Su outfit <strong>«{confirmacionGuardado.nombre}»</strong> ha sido
                  guardado satisfactoriamente en su colección.
                </span>
                <Link to="/favoritos" className="creador-enlace-favoritos">
                  Ir a Favoritos →
                </Link>
              </div>
            )}
          </form>
        </section>
      </div>
    </div>
  );
}

export default CreadorOutfits;
