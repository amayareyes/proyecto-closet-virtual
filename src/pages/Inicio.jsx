import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCloset } from '../context/ClosetContext';
import TarjetaPrenda from '../components/TarjetaPrenda';
import './Inicio.css';

// Configuración de las tarjetas de acceso rápido a los módulos de la aplicación
const ACCESOS_RAPIDOS = [
  {
    ruta: '/closet',
    titulo: 'Mi Clóset',
    detalle: 'Guardarropa',
    descripcion: 'Explore todas sus prendas organizadas por categoría en formato moodboard.',
    tipoIcono: 'closet',
  },
  {
    ruta: '/agregar',
    titulo: 'Agregar Prenda',
    detalle: 'Nuevo registro',
    descripcion: 'Incorpore nuevas piezas a su colección personal de manera ordenada.',
    tipoIcono: 'agregar',
  },
  {
    ruta: '/outfits',
    titulo: 'Creador de Outfits',
    detalle: 'Combinaciones',
    descripcion: 'Diseñe conjuntos personalizados combinando sus prendas predilectas.',
    tipoIcono: 'outfits',
  },
  {
    ruta: '/favoritos',
    titulo: 'Favoritos',
    detalle: 'Colección guardada',
    descripcion: 'Consulte los outfits que ha seleccionado y conservado como predilectos.',
    tipoIcono: 'favoritos',
  },
];

/**
 * Renderiza un ícono vectorial minimalista acorde con cada sección de acceso rápido.
 * @param {Object} props - Propiedades del componente.
 * @param {string} props.tipo - Identificador del ícono solicitado.
 */
function IconoAcceso({ tipo }) {
  switch (tipo) {
    case 'closet':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 6a2 2 0 1 0-2-2c0 1.2 2 2 2 3.5V9" />
          <path d="M12 9 3.8 14.2a1.4 1.4 0 0 0 .8 2.6h14.8a1.4 1.4 0 0 0 .8-2.6L12 9Z" />
        </svg>
      );
    case 'agregar':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v8" />
          <path d="M8 12h8" />
        </svg>
      );
    case 'outfits':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 3 1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3Z" />
          <path d="M19 16l.8 2 .2.2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
        </svg>
      );
    case 'favoritos':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 20.5s-7.5-4.7-9.2-9.2C1.6 8 3.8 4.8 7.2 4.8c2 0 3.7 1 4.8 2.5 1.1-1.5 2.8-2.5 4.8-2.5 3.4 0 5.6 3.2 4.4 6.5-1.7 4.5-9.2 9.2-9.2 9.2Z" />
        </svg>
      );
  }
}

/**
 * Elige un elemento aleatorio de un arreglo dado.
 * @param {Array} lista - Arreglo de prendas candidatas.
 * @returns {*|null} Elemento seleccionado o null si la lista está vacía.
 */
function elegirAleatorio(lista) {
  if (!lista || lista.length === 0) return null;
  const indice = Math.floor(Math.random() * lista.length);
  return lista[indice];
}

/**
 * Construye una combinación aleatoria coherente a partir de las prendas disponibles.
 * Alterna entre conjunto (top + bottom) o vestido, añadiendo zapatos y accesorios si existen.
 * @param {Array} prendas - Inventario actual de prendas.
 * @returns {Array} Arreglo con las prendas seleccionadas para el outfit.
 */
function generarCombinacionAleatoria(prendas) {
  if (!prendas || prendas.length === 0) return [];

  const porCategoria = {
    tops: prendas.filter((p) => p.categoria === 'tops'),
    bottoms: prendas.filter((p) => p.categoria === 'bottoms'),
    vestidos: prendas.filter((p) => p.categoria === 'vestidos'),
    zapatos: prendas.filter((p) => p.categoria === 'zapatos'),
    accesorios: prendas.filter((p) => p.categoria === 'accesorios'),
  };

  const seleccion = [];
  const usarVestido =
    porCategoria.vestidos.length > 0 &&
    (Math.random() < 0.45 ||
      (porCategoria.tops.length === 0 && porCategoria.bottoms.length === 0));

  if (usarVestido) {
    const vestido = elegirAleatorio(porCategoria.vestidos);
    if (vestido) seleccion.push(vestido);
  } else {
    const top = elegirAleatorio(porCategoria.tops);
    const bottom = elegirAleatorio(porCategoria.bottoms);
    if (top) seleccion.push(top);
    if (bottom) seleccion.push(bottom);
  }

  const calzado = elegirAleatorio(porCategoria.zapatos);
  const accesorio = elegirAleatorio(porCategoria.accesorios);
  if (calzado) seleccion.push(calzado);
  if (accesorio) seleccion.push(accesorio);

  // Respaldo si las categorías estaban incompletas: tomar prendas aleatorias distintas
  if (seleccion.length === 0) {
    const mezcladas = [...prendas].sort(() => Math.random() - 0.5);
    return mezcladas.slice(0, Math.min(3, mezcladas.length));
  }

  return seleccion;
}

/**
 * Genera una firma ordenada de identificadores para comparar dos combinaciones.
 * @param {Array} combinacion - Arreglo de prendas del outfit.
 * @returns {string} Cadena representativa de los IDs seleccionados.
 */
function obtenerFirmaOutfit(combinacion) {
  return combinacion
    .map((prenda) => prenda.id)
    .sort((a, b) => a - b)
    .join('-');
}

/**
 * Página de inicio: bienvenida editorial con titular en Playfair Display,
 * módulo "Outfit del día" y tarjetas de acceso rápido con íconos y hover suave.
 */
function Inicio() {
  const { prendas, guardarOutfit, alternarFavorito } = useCloset();
  const [outfitDelDia, setOutfitDelDia] = useState([]);
  const [outfitGuardadoId, setOutfitGuardadoId] = useState(null);

  /**
   * Genera un nuevo outfit procurando que sea distinto al mostrado actualmente
   * cuando existan combinaciones alternativas disponibles.
   */
  const generarNuevoOutfit = useCallback(() => {
    setOutfitDelDia((anterior) => {
      const firmaAnterior = obtenerFirmaOutfit(anterior);
      let candidato = generarCombinacionAleatoria(prendas);

      for (let intento = 0; intento < 8; intento += 1) {
        if (obtenerFirmaOutfit(candidato) !== firmaAnterior) {
          break;
        }
        candidato = generarCombinacionAleatoria(prendas);
      }

      return candidato;
    });
    setOutfitGuardadoId(null);
  }, [prendas]);

  useEffect(() => {
    generarNuevoOutfit();
  }, [generarNuevoOutfit]);

  /**
   * Almacena el outfit sugerido actual en el historial y lo marca como favorito.
   */
  const manejarGuardarEnFavoritos = () => {
    if (outfitDelDia.length === 0 || outfitGuardadoId) return;

    const nuevoOutfit = guardarOutfit({
      nombre: `Outfit del día (${new Date().toLocaleDateString('es-MX')})`,
      ocasion: outfitDelDia[0]?.ocasion || 'Inspiración diaria',
      prendas: outfitDelDia,
    });
    alternarFavorito(nuevoOutfit.id);
    setOutfitGuardadoId(nuevoOutfit.id);
  };

  return (
    <div className="inicio-pagina">
      {/* Sección de bienvenida con titular principal en Playfair Display */}
      <section className="inicio-hero tarjeta-editorial" aria-labelledby="inicio-titulo-principal">
        <span className="inicio-etiqueta">Edición Personal de Estilo</span>
        <h1 id="inicio-titulo-principal" className="titulo-editorial inicio-titulo">
          Bienvenido a su <span className="inicio-titulo-enfasis">Closet Virtual</span>
        </h1>
        <p className="detalle-script inicio-lema">
          Inspiración diaria para su guardarropa
        </p>
        <p className="inicio-subtitulo">
          Organice sus prendas como un tablero editorial, descubra combinaciones armónicas
          y conserve sus conjuntos predilectos en un solo lugar.
        </p>
        <div className="inicio-acciones-hero">
          <Link to="/closet" className="btn-primario">
            Explorar Mi Clóset
          </Link>
          <Link to="/favoritos" className="btn-secundario">
            Ver Outfits Favoritos
          </Link>
        </div>
      </section>

      {/* Sección Outfit del día */}
      <section className="inicio-outfit-dia tarjeta-editorial" aria-labelledby="titulo-outfit-dia">
        <div className="outfit-dia-cabecera">
          <div className="outfit-dia-titulos">
            <span className="detalle-script">Sugerencia editorial</span>
            <h2 id="titulo-outfit-dia" className="titulo-editorial">
              Outfit del día
            </h2>
            <p className="outfit-dia-descripcion">
              Combinación generada aleatoriamente con las prendas disponibles en su clóset.
            </p>
          </div>

          <div className="outfit-dia-botones">
            <button
              type="button"
              className="btn-secundario btn-generar-outfit"
              onClick={generarNuevoOutfit}
            >
              <svg
                className="icono-btn-rotar"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                <polyline points="21 3 21 9 15 9" />
              </svg>
              Generar otro outfit
            </button>

            <button
              type="button"
              className="btn-primario"
              onClick={manejarGuardarEnFavoritos}
              disabled={Boolean(outfitGuardadoId) || outfitDelDia.length === 0}
            >
              {outfitGuardadoId ? '✓ Guardado en Favoritos' : '♥ Guardar en Favoritos'}
            </button>
          </div>
        </div>

        {/* Barra de resumen de piezas del conjunto sugerido */}
        {outfitDelDia.length > 0 && (
          <div className="outfit-dia-resumen">
            <span className="outfit-dia-pill">
              {outfitDelDia.length}{' '}
              {outfitDelDia.length === 1 ? 'prenda seleccionada' : 'prendas seleccionadas'}
            </span>
          </div>
        )}

        <div className="outfit-dia-grid">
          {outfitDelDia.map((prenda) => (
            <TarjetaPrenda key={prenda.id} prenda={prenda} compacta />
          ))}
        </div>
      </section>

      {/* Sección de accesos rápidos a los demás módulos */}
      <section className="inicio-accesos" aria-labelledby="titulo-accesos">
        <div className="accesos-cabecera">
          <h2 id="titulo-accesos" className="titulo-editorial">
            Accesos rápidos
          </h2>
          <p>Diríjase directamente a cada módulo de su organizador.</p>
        </div>

        <div className="accesos-grid">
          {ACCESOS_RAPIDOS.map((acceso) => (
            <Link key={acceso.ruta} to={acceso.ruta} className="acceso-tarjeta tarjeta-editorial">
              <div className="acceso-superior">
                <span className="acceso-icono" aria-hidden="true">
                  <IconoAcceso tipo={acceso.tipoIcono} />
                </span>
                <span className="acceso-badge">{acceso.detalle}</span>
              </div>
              <h3 className="titulo-editorial acceso-titulo">{acceso.titulo}</h3>
              <p className="acceso-descripcion">{acceso.descripcion}</p>
              <span className="acceso-enlace">
                Ingresar <span className="acceso-flecha" aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Inicio;
