import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, PlusCircle } from 'lucide-react';
import { useCloset } from '../context/ClosetContext';
import { CATEGORIAS_PERMITIDAS } from '../data/prendas';
import PrendaVisual, { ETIQUETAS_CATEGORIA } from '../components/PrendaVisual';
import './AgregarPrenda.css';

const OCASIONES = ['Diario', 'Oficina', 'Casual elegante', 'Formal', 'Cóctel', 'Fiesta'];
const VACIO = { nombre: '', categoria: '', color: '', ocasion: '', enlace: '' };

function AgregarPrenda() {
  const { agregarPrenda } = useCloset();

  const [datos, setDatos] = useState(VACIO);     // lo que se escribe en el formulario
  const [foto, setFoto] = useState('');          // foto subida (en base64)
  const [errorFoto, setErrorFoto] = useState('');
  const [errores, setErrores] = useState({});    // mensajes de validación
  const [guardada, setGuardada] = useState(null); // prenda recién guardada

  // Actualiza el campo que la usuaria está escribiendo
  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  // Convierte la foto elegida a texto (base64) para guardarla en localStorage
  const elegirFoto = (e) => {
    const archivo = e.target.files[0];
    setFoto('');
    setErrorFoto('');
    if (!archivo) return;
    if (!archivo.type.startsWith('image/')) {
      setErrorFoto('Ese archivo no es una imagen.');
      return;
    }
    if (archivo.size > 1024 * 1024) {
      setErrorFoto('La foto pesa más de 1 MB. Elige una más ligera.');
      return;
    }
    const lector = new FileReader();
    lector.onload = () => setFoto(lector.result);
    lector.readAsDataURL(archivo);
  };

  // Revisa los campos obligatorios y devuelve los errores encontrados
  const validar = () => {
    const e = {};
    if (datos.nombre.trim().length < 3) e.nombre = 'Escribe un nombre de al menos 3 letras.';
    if (!datos.categoria) e.categoria = 'Elige una categoría.';
    if (!datos.color.trim()) e.color = 'Cuéntanos de qué color es.';
    if (!datos.ocasion) e.ocasion = 'Elige una ocasión.';
    if (datos.enlace && !datos.enlace.startsWith('http')) {
      e.imagen = 'El enlace debe empezar con http:// o https://';
    }
    if (errorFoto) e.imagen = errorFoto;
    return e;
  };

  // Al enviar: valida y, si todo está bien, guarda la prenda
  const enviar = (e) => {
    e.preventDefault();
    const nuevos = validar();
    setErrores(nuevos);
    if (Object.keys(nuevos).length > 0) return;

    const prenda = agregarPrenda({
      nombre: datos.nombre.trim(),
      categoria: datos.categoria,
      color: datos.color.trim(),
      imagen: foto || datos.enlace.trim(), // si no hay imagen, queda vacío
      ocasion: datos.ocasion,
    });
    setGuardada(prenda);
  };

  // Vuelve al formulario en blanco
  const agregarOtra = () => {
    setDatos(VACIO);
    setFoto('');
    setErrorFoto('');
    setErrores({});
    setGuardada(null);
  };

  // Pantalla de confirmación
  if (guardada) {
    return (
      <section className="agregar-pagina">
        <div className="agregar-caja agregar-confirmacion" role="status">
          <CheckCircle2 size={40} strokeWidth={1.75} className="agregar-check" />
          <h1 className="titulo-editorial">
            ¡Prenda <span className="titulo-cursiva">guardada</span>!
          </h1>
          <p>«{guardada.nombre}» ya está en tu clóset.</p>
          <div className="agregar-miniatura">
            <PrendaVisual prenda={guardada} />
          </div>
          <Link to="/closet" className="agregar-boton">Ver en Mi Clóset</Link>
          <button type="button" className="agregar-boton agregar-boton--claro" onClick={agregarOtra}>
            Agregar otra prenda
          </button>
        </div>
      </section>
    );
  }

  // Formulario
  return (
    <section className="agregar-pagina">
      <header className="agregar-encabezado">
        <PlusCircle size={32} strokeWidth={1.75} className="agregar-check" />
        <h1 className="titulo-editorial">
          Agrega una <span className="titulo-cursiva">prenda</span>
        </h1>
        <p>Cuéntanos cómo es y la sumamos a tu clóset.</p>
      </header>

      <form className="agregar-caja" onSubmit={enviar} noValidate>
        <label>
          Nombre *
          <input name="nombre" value={datos.nombre} onChange={cambiar} placeholder="Ej. Blusa de satén marfil" />
          {errores.nombre && <span className="agregar-error">{errores.nombre}</span>}
        </label>

        <label>
          Categoría *
          <select name="categoria" value={datos.categoria} onChange={cambiar}>
            <option value="">Elige una categoría</option>
            {CATEGORIAS_PERMITIDAS.map((cat) => (
              <option key={cat} value={cat}>{ETIQUETAS_CATEGORIA[cat]}</option>
            ))}
          </select>
          {errores.categoria && <span className="agregar-error">{errores.categoria}</span>}
        </label>

        <label>
          Color *
          <input name="color" value={datos.color} onChange={cambiar} placeholder="Ej. Rosa pastel" />
          {errores.color && <span className="agregar-error">{errores.color}</span>}
        </label>

        <label>
          Ocasión *
          <select name="ocasion" value={datos.ocasion} onChange={cambiar}>
            <option value="">Elige una ocasión</option>
            {OCASIONES.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
          {errores.ocasion && <span className="agregar-error">{errores.ocasion}</span>}
        </label>

        <label>
          Imagen por enlace (opcional)
          <input name="enlace" value={datos.enlace} onChange={cambiar} placeholder="https://..." />
        </label>

        <label>
          O sube una foto (opcional, máx. 1 MB)
          <input type="file" accept="image/*" onChange={elegirFoto} />
          {errores.imagen && <span className="agregar-error">{errores.imagen}</span>}
        </label>

        <button type="submit" className="agregar-boton">Guardar prenda</button>
      </form>
    </section>
  );
}

export default AgregarPrenda;