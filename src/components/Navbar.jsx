import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

// Enlaces de navegación correspondientes a las 5 rutas de la aplicación
const ENLACES_NAV = [
  { ruta: '/', etiqueta: 'Inicio', exacto: true },
  { ruta: '/closet', etiqueta: 'Mi Clóset' },
  { ruta: '/agregar', etiqueta: 'Agregar Prenda' },
  { ruta: '/outfits', etiqueta: 'Creador de Outfits' },
  { ruta: '/favoritos', etiqueta: 'Favoritos' },
];

/**
 * Barra de navegación principal con logotipo editorial, enlaces a las cinco rutas
 * y menú hamburguesa adaptable para dispositivos móviles.
 */
function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const alternarMenu = () => {
    setMenuAbierto((prev) => !prev);
  };

  const cerrarMenu = () => {
    setMenuAbierto(false);
  };

  return (
    <header className="navbar-contenedor">
      <nav className="navbar-barra" aria-label="Navegación principal">
        {/* Logotipo de la marca */}
        <NavLink to="/" className="navbar-logo" onClick={cerrarMenu}>
          <span className="navbar-logo-icono" aria-hidden="true">
            ✦
          </span>
          <span className="navbar-logo-texto">
            Closet <span className="navbar-logo-acento">Virtual</span>
          </span>
        </NavLink>

        {/* Botón hamburguesa visible en pantallas pequeñas */}
        <button
          type="button"
          className={`navbar-hamburguesa ${menuAbierto ? 'abierto' : ''}`}
          onClick={alternarMenu}
          aria-expanded={menuAbierto}
          aria-label={
            menuAbierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
          }
        >
          <span />
          <span />
          <span />
        </button>

        {/* Lista de enlaces de navegación */}
        <ul className={`navbar-enlaces ${menuAbierto ? 'visible' : ''}`}>
          {ENLACES_NAV.map((enlace) => (
            <li key={enlace.ruta}>
              <NavLink
                to={enlace.ruta}
                end={enlace.exacto}
                className={({ isActive }) =>
                  `navbar-enlace ${isActive ? 'activo' : ''}`
                }
                onClick={cerrarMenu}
              >
                {enlace.etiqueta}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
