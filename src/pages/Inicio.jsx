import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCloset } from '../context/ClosetContext';
import TarjetaPrenda from '../components/TarjetaPrenda';
import './Inicio.css';

// Accesos rápidos a las demás secciones de la aplicación
const ACCESOS_RAPIDOS = [
  {
    ruta: '/closet',
    titulo: 'Mi Clóset',
    detalle: 'Explorar inventario',
    descripcion: 'Visualice todas sus prendas organizadas por categoría en estilo moodboard.',
    icono: '🪞',
  },
  {
    ruta: '/agregar',
    titulo: 'Agregar Prenda',
    detalle: 'Próximamente',
    descripcion: 'Sección destinada al registro de nuevas piezas en su guardarropa.',
    icono: '✨',
  },
  {
    ruta: '/outfits',
    titulo: 'Creador de Outfits',
    detalle: 'Próximamente',
    descripcion: 'Espacio creativo para diseñar sus propias combinaciones personalizadas.',
    icono: '🎨',
  },
  {
    ruta: '/favoritos',
    titulo: 'Favoritos',
    detalle: 'Colección guardada',
    descripcion: 'Consulte los outfits que ha seleccionado y conservado como predilectos.',
    icono: '💗',
  },
];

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
    (Math.random() < 0.4 ||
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
 * Página de inicio: bienvenida editorial, sección "Outfit del día" y accesos rápidos.
 */
function Inicio() {
  const { prendas, guardarOutfit, alternarFavorito } = useCloset();
  const [outfitDelDia, setOutfitDelDia] = useState([]);
  const [outfitGuardadoId, setOutfitGuardadoId] = useState(null);

  const generarNuevoOutfit = useCallback(() => {
    const combinacion = generarCombinacionAleatoria(prendas);
    setOutfitDelDia(combinacion);
    setOutfitGuardadoId(null);
  }, [prendas]);

  useEffect(() => {
    generarNuevoOutfit();
  }, [generarNuevoOutfit]);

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
      {/* Sección de bienvenida editorial */}
      <section className="inicio-hero tarjeta-editorial">
        <span className="inicio-etiqueta">Edición Personal de Estilo</span>
        <h1 className="titulo-editorial inicio-titulo">
          Bienvenido a su <span className="detalle-script inicio-script">Closet Virtual</span>
        </h1>
        <p className="inicio-subtitulo">
          Organice su guardarropa como un tablero de inspiración editorial, descubra
          combinaciones armónicas y conserve sus conjuntos predilectos en un solo lugar.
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
          <div>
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
              className="btn-secundario"
              onClick={generarNuevoOutfit}
            >
              ↻ Nueva combinación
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

        <div className="outfit-dia-grid">
          {outfitDelDia.map((prenda) => (
            <TarjetaPrenda key={prenda.id} prenda={prenda} compacta />
          ))}
        </div>
      </section>

      {/* Sección de accesos rápidos */}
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
                  {acceso.icono}
                </span>
                <span className="acceso-badge">{acceso.detalle}</span>
              </div>
              <h3 className="titulo-editorial acceso-titulo">{acceso.titulo}</h3>
              <p className="acceso-descripcion">{acceso.descripcion}</p>
              <span className="acceso-enlace">Ingresar →</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Inicio;
