import { Link, NavLink } from 'react-router-dom';
import { Heart, Home, Layers, Plus, Shirt, Sparkles } from 'lucide-react';
import './Navbar.css';

// Enlaces de navegación para escritorio (la ruta /agregar tiene botón destacado)
const ENLACES_ESCRITORIO = [
  { ruta: '/', etiqueta: 'Inicio', exacto: true },
  { ruta: '/closet', etiqueta: 'Mi Clóset' },
  { ruta: '/outfits', etiqueta: 'Creador' },
  { ruta: '/favoritos', etiqueta: 'Favoritos' },
];

// Enlaces de la barra inferior fija en móvil (5 íconos con etiquetas cortas)
const ENLACES_MOVIL = [
  { ruta: '/', etiqueta: 'Inicio', icono: Home, exacto: true },
  { ruta: '/closet', etiqueta: 'Clóset', icono: Shirt },
  { ruta: '/agregar', etiqueta: 'Agregar', icono: Plus, destacado: true },
  { ruta: '/outfits', etiqueta: 'Outfits', icono: Layers },
  { ruta: '/favoritos', etiqueta: 'Favoritos', icono: Heart },
];

/**
 * Barra de navegación superior en escritorio (con enlaces de subrayado animado
 * y botón "+ Agregar") y barra inferior fija con 5 íconos en dispositivos móviles.
 */
function Navbar() {
  return (
    <>
      <header className="navbar-contenedor">
        <nav className="navbar-barra" aria-label="Navegación principal">
          {/* Logotipo a la izquierda (único lugar con Dancing Script) */}
          <NavLink to="/" className="navbar-logo">
            <span className="navbar-logo-icono" aria-hidden="true">
              <Sparkles size={16} strokeWidth={1.8} />
            </span>
            <span className="navbar-logo-texto">Closet Virtual</span>
          </NavLink>

          {/* Enlaces con subrayado animado en escritorio */}
          <ul className="navbar-enlaces">
            {ENLACES_ESCRITORIO.map((enlace) => (
              <li key={enlace.ruta}>
                <NavLink
                  to={enlace.ruta}
                  end={enlace.exacto}
                  className={({ isActive }) =>
                    `navbar-enlace ${isActive ? 'activo' : ''}`
                  }
                >
                  {enlace.etiqueta}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Botón destacado "+ Agregar" */}
          <Link to="/agregar" className="navbar-btn-agregar">
            <Plus size={16} strokeWidth={2.2} aria-hidden="true" />
            <span>Agregar</span>
          </Link>
        </nav>
      </header>

      {/* Barra de navegación inferior fija para móvil (reemplaza al menú hamburguesa) */}
      <nav className="navbar-movil-inferior" aria-label="Navegación móvil">
        {ENLACES_MOVIL.map((item) => {
          const Icono = item.icono;
          return (
            <NavLink
              key={item.ruta}
              to={item.ruta}
              end={item.exacto}
              className={({ isActive }) =>
                `navbar-movil-item ${item.destacado ? 'destacado' : ''} ${
                  isActive ? 'activo' : ''
                }`
              }
            >
              <span className="navbar-movil-icono" aria-hidden="true">
                <Icono size={item.destacado ? 20 : 19} strokeWidth={1.9} />
              </span>
              <span className="navbar-movil-etiqueta">{item.etiqueta}</span>
            </NavLink>
          );
        })}
      </nav>
    </>
  );
}

export default Navbar;
