import { PlusCircle } from 'lucide-react';
import './Provisional.css';

/**
 * Pantalla provisional para el módulo Agregar Prenda.
 */
function AgregarPrenda() {
  return (
    <section className="provisional-contenedor tarjeta-editorial">
      <span className="provisional-icono" aria-hidden="true">
        <PlusCircle size={28} strokeWidth={1.75} />
      </span>
      <h1 className="titulo-editorial">
        Agrega una <span className="titulo-cursiva">prenda</span>
      </h1>
      <p className="provisional-subtitulo">
        Muy pronto podrás subir tus piezas desde aquí.
      </p>
      <span className="provisional-texto">En construcción</span>
    </section>
  );
}

export default AgregarPrenda;
