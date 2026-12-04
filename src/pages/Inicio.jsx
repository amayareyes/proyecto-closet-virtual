import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Check,
  Heart,
  Layers,
  Plus,
  RefreshCw,
  Shirt,
  Sparkles,
  Tag,
} from 'lucide-react';
import { useCloset } from '../context/ClosetContext';
import PrendaVisual, { ETIQUETAS_CATEGORIA } from '../components/PrendaVisual';
import './Inicio.css';

// Accesos rápidos a las secciones principales de la app
const ACCESOS_RAPIDOS = [
  {
    ruta: '/closet',
    titulo: 'Tu clóset',
    descripcion: 'Explora tus prendas y filtra por categoría.',
    icono: Shirt,
  },
  {
    ruta: '/agregar',
    titulo: 'Agregar prenda',
    descripcion: 'Suma nuevas piezas a tu colección.',
    icono: Plus,
  },
  {
    ruta: '/outfits',
    titulo: 'Crear outfit',
    descripcion: 'Arma combinaciones nuevas en tu tablero.',
    icono: Layers,
  },
  {
    ruta: '/favoritos',
    titulo: 'Tus favoritos',
    descripcion: 'Vuelve a los looks que ya guardaste.',
    icono: Heart,
  },
];

/**
 * Elige un elemento aleatorio de un arreglo dado.
 * @param {Array} lista - Arreglo de prendas candidatas.
 * @returns {*|null} Elemento seleccionado o null si está vacía.
 */
function elegirAleatorio(lista) {
  if (!lista || lista.length === 0) return null;
  const indice = Math.floor(Math.random() * lista.length);
  return lista[indice];
}

/**
 * Construye una combinación aleatoria coherente a partir de las prendas disponibles.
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

  if (seleccion.length === 0) {
    const mezcladas = [...prendas].sort(() => Math.random() - 0.5);
    return mezcladas.slice(0, Math.min(3, mezcladas.length));
  }

  return seleccion;
}

/**
 * Genera una firma ordenada de identificadores para evitar repetir el mismo look.
 * @param {Array} combinacion - Prendas del outfit.
 * @returns {string} Firma única de los IDs.
 */
function obtenerFirmaOutfit(combinacion) {
  return combinacion
    .map((prenda) => prenda.id)
    .sort((a, b) => a - b)
    .join('-');
}

/**
 * Calcula la categoría con mayor cantidad de prendas en el inventario.
 * @param {Array} prendas - Inventario actual de prendas.
 * @returns {{ etiqueta: string, total: number }} Categoría líder y conteo.
 */
function obtenerCategoriaDominante(prendas) {
  if (!prendas || prendas.length === 0) {
    return { etiqueta: 'Sin prendas', total: 0 };
  }

  const conteos = {};
  for (const prenda of prendas) {
    conteos[prenda.categoria] = (conteos[prenda.categoria] || 0) + 1;
  }

  const [categoriaTop, totalTop] = Object.entries(conteos).sort(
    (a, b) => b[1] - a[1]
  )[0];

  return {
    etiqueta: ETIQUETAS_CATEGORIA[categoriaTop] || categoriaTop,
    total: totalTop,
  };
}

/**
 * Página Inicio: saludo cercano, tarjeta protagonista "Outfit del día" con collage
 * sobrepuesto, fila de estadísticas y accesos rápidos con íconos SVG.
 */
function Inicio() {
  const { prendas, outfits, guardarOutfit, alternarFavorito } = useCloset();
  const [outfitDelDia, setOutfitDelDia] = useState([]);
  const [outfitGuardadoId, setOutfitGuardadoId] = useState(null);

  const categoriaDominante = useMemo(
    () => obtenerCategoriaDominante(prendas),
    [prendas]
  );

  // Genera un outfit nuevo procurando que cambie respecto al actual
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

  // Guarda el outfit actual en el historial y lo marca como favorito
  const manejarGuardarEnFavoritos = () => {
    if (outfitDelDia.length === 0 || outfitGuardadoId) return;

    const nuevoOutfit = guardarOutfit({
      nombre: `Outfit del día (${new Date().toLocaleDateString('es-MX')})`,
      ocasion: outfitDelDia[0]?.ocasion || 'Diario',
      prendas: outfitDelDia,
    });
    alternarFavorito(nuevoOutfit.id);
    setOutfitGuardadoId(nuevoOutfit.id);
  };

  return (
    <div className="inicio-pagina">
      {/* Saludo principal */}
      <header className="inicio-saludo">
        <h1 className="titulo-editorial inicio-titulo">
          ¿Qué te pones <span className="titulo-cursiva">hoy</span>?
        </h1>
        <p className="inicio-subtitulo">
          Inspírate con tu propio clóset y arma combinaciones en segundos.
        </p>
      </header>

      {/* Tarjeta protagonista: Outfit del día con collage sobrepuesto */}
      <section
        className="inicio-outfit-dia tarjeta-editorial"
        aria-labelledby="titulo-outfit-dia"
      >
        <div className="outfit-dia-collage" aria-label="Collage del outfit sugerido">
          {outfitDelDia.slice(0, 4).map((prenda, indice) => (
            <div
              key={prenda.id}
              className={`collage-pieza collage-pieza--${indice}`}
              title={prenda.nombre}
            >
              <PrendaVisual prenda={prenda} iconoSize={28} />
              <span className="collage-pieza-etiqueta">
                {ETIQUETAS_CATEGORIA[prenda.categoria] || prenda.categoria}
              </span>
            </div>
          ))}
        </div>

        <div className="outfit-dia-contenido">
          <div className="outfit-dia-cabecera">
            <span className="outfit-dia-kicker">
              <Sparkles size={14} strokeWidth={2} aria-hidden="true" />
              <span>Outfit del día</span>
            </span>
            <h2 id="titulo-outfit-dia" className="titulo-editorial outfit-dia-titulo">
              Tu look sugerido
            </h2>
          </div>

          {/* Listado limpio de las prendas incluidas en el collage */}
          <ul className="outfit-dia-lista">
            {outfitDelDia.map((prenda) => (
              <li key={prenda.id} className="outfit-dia-item">
                <span className="outfit-dia-punto" aria-hidden="true" />
                <div>
                  <span className="outfit-dia-nombre">{prenda.nombre}</span>
                  <span className="outfit-dia-meta">
                    {prenda.color} · {prenda.ocasion}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <div className="outfit-dia-botones">
            <button
              type="button"
              className="btn-secundario btn-otro-outfit"
              onClick={generarNuevoOutfit}
            >
              <RefreshCw size={16} strokeWidth={2} className="icono-rotar" aria-hidden="true" />
              <span>Otro outfit</span>
            </button>

            <button
              type="button"
              className="btn-primario"
              onClick={manejarGuardarEnFavoritos}
              disabled={Boolean(outfitGuardadoId) || outfitDelDia.length === 0}
            >
              {outfitGuardadoId ? (
                <>
                  <Check size={16} strokeWidth={2.2} aria-hidden="true" />
                  <span>Guardado</span>
                </>
              ) : (
                <>
                  <Heart size={16} strokeWidth={2} aria-hidden="true" />
                  <span>Guardar</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Fila de estadísticas */}
      <section className="inicio-estadisticas" aria-label="Resumen de tu clóset">
        <article className="estadistica-tarjeta tarjeta-editorial">
          <span className="estadistica-icono" aria-hidden="true">
            <Shirt size={20} strokeWidth={1.8} />
          </span>
          <div className="estadistica-datos">
            <span className="titulo-editorial estadistica-valor">{prendas.length}</span>
            <span className="estadistica-etiqueta">
              {prendas.length === 1 ? 'Prenda en tu clóset' : 'Prendas en tu clóset'}
            </span>
          </div>
        </article>

        <article className="estadistica-tarjeta tarjeta-editorial">
          <span className="estadistica-icono" aria-hidden="true">
            <Bookmark size={20} strokeWidth={1.8} />
          </span>
          <div className="estadistica-datos">
            <span className="titulo-editorial estadistica-valor">{outfits.length}</span>
            <span className="estadistica-etiqueta">
              {outfits.length === 1 ? 'Outfit guardado' : 'Outfits guardados'}
            </span>
          </div>
        </article>

        <article className="estadistica-tarjeta tarjeta-editorial">
          <span className="estadistica-icono" aria-hidden="true">
            <Tag size={20} strokeWidth={1.8} />
          </span>
          <div className="estadistica-datos">
            <span className="titulo-editorial estadistica-valor estadistica-valor--texto">
              {categoriaDominante.etiqueta}
            </span>
            <span className="estadistica-etiqueta">
              Categoría top ({categoriaDominante.total})
            </span>
          </div>
        </article>
      </section>

      {/* Accesos rápidos con íconos */}
      <section className="inicio-accesos" aria-labelledby="titulo-accesos">
        <h2 id="titulo-accesos" className="titulo-editorial accesos-titulo">
          Accesos rápidos
        </h2>

        <div className="accesos-grid">
          {ACCESOS_RAPIDOS.map((acceso) => {
            const Icono = acceso.icono;
            return (
              <Link
                key={acceso.ruta}
                to={acceso.ruta}
                className="acceso-tarjeta tarjeta-editorial"
              >
                <div className="acceso-superior">
                  <span className="acceso-icono" aria-hidden="true">
                    <Icono size={20} strokeWidth={1.85} />
                  </span>
                  <ArrowRight
                    size={17}
                    strokeWidth={1.9}
                    className="acceso-flecha"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="titulo-editorial acceso-titulo">{acceso.titulo}</h3>
                <p className="acceso-descripcion">{acceso.descripcion}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Inicio;
