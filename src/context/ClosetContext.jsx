import { createContext, useContext, useEffect, useState } from 'react';
import prendasIniciales from '../data/prendas';

// Claves utilizadas para persistir el estado en localStorage
const STORAGE_KEYS = {
  PRENDAS: 'closet_virtual_prendas',
  OUTFITS: 'closet_virtual_outfits',
  FAVORITOS: 'closet_virtual_favoritos',
};

// Contexto global de la aplicación
const ClosetContext = createContext(null);

/**
 * Lee y parsea de forma segura un valor almacenado en localStorage.
 * @param {string} clave - Nombre de la clave en localStorage.
 * @param {*} valorPorDefecto - Valor de respaldo si no existe o falla el parseo.
 * @returns {*} Datos recuperados o el valor por defecto.
 */
function leerLocalStorage(clave, valorPorDefecto) {
  try {
    const guardado = localStorage.getItem(clave);
    return guardado ? JSON.parse(guardado) : valorPorDefecto;
  } catch (error) {
    console.error(`Error al leer "${clave}" desde localStorage:`, error);
    return valorPorDefecto;
  }
}

/**
 * Proveedor del contexto ClosetProvider.
 * Centraliza el estado de prendas, outfits y favoritos con persistencia en localStorage.
 */
export function ClosetProvider({ children }) {
  const [prendas, setPrendas] = useState(() =>
    leerLocalStorage(STORAGE_KEYS.PRENDAS, prendasIniciales)
  );
  const [outfits, setOutfits] = useState(() =>
    leerLocalStorage(STORAGE_KEYS.OUTFITS, [])
  );
  const [favoritos, setFavoritos] = useState(() =>
    leerLocalStorage(STORAGE_KEYS.FAVORITOS, [])
  );

  // Sincronización automática de prendas en localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRENDAS, JSON.stringify(prendas));
    } catch (error) {
      console.error('Error al guardar prendas en localStorage:', error);
    }
  }, [prendas]);

  // Sincronización automática de outfits en localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.OUTFITS, JSON.stringify(outfits));
    } catch (error) {
      console.error('Error al guardar outfits en localStorage:', error);
    }
  }, [outfits]);

  // Sincronización automática de favoritos en localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.FAVORITOS, JSON.stringify(favoritos));
    } catch (error) {
      console.error('Error al guardar favoritos en localStorage:', error);
    }
  }, [favoritos]);

  /**
   * Agrega una nueva prenda al guardarropa.
   * @param {Object} nuevaPrenda - Datos de la prenda { nombre, categoria, color, imagen, ocasion }.
   * @returns {Object} La prenda creada con su identificador único.
   */
  const agregarPrenda = (nuevaPrenda) => {
    const prendaConId = {
      ...nuevaPrenda,
      id: Date.now(),
    };
    setPrendas((prev) => [prendaConId, ...prev]);
    return prendaConId;
  };

  /**
   * Guarda un nuevo outfit en el historial.
   * @param {Object} nuevoOutfit - Datos del outfit { nombre, prendas, ocasion }.
   * @returns {Object} El outfit guardado con su identificador y fecha.
   */
  const guardarOutfit = (nuevoOutfit) => {
    const outfitConId = {
      ...nuevoOutfit,
      id: nuevoOutfit.id || `outfit-${Date.now()}`,
      fechaCreacion: new Date().toISOString(),
    };
    setOutfits((prev) => [outfitConId, ...prev]);
    return outfitConId;
  };

  /**
   * Agrega o retira el identificador de un outfit de la lista de favoritos.
   * @param {string|number} outfitId - Identificador del outfit.
   */
  const alternarFavorito = (outfitId) => {
    setFavoritos((prev) =>
      prev.includes(outfitId)
        ? prev.filter((id) => id !== outfitId)
        : [...prev, outfitId]
    );
  };

  const valor = {
    prendas,
    outfits,
    favoritos,
    agregarPrenda,
    guardarOutfit,
    alternarFavorito,
  };

  return (
    <ClosetContext.Provider value={valor}>{children}</ClosetContext.Provider>
  );
}

/**
 * Hook personalizado para consumir el contexto del clóset de manera segura.
 */
export function useCloset() {
  const contexto = useContext(ClosetContext);
  if (!contexto) {
    throw new Error('useCloset debe utilizarse dentro de un ClosetProvider.');
  }
  return contexto;
}
