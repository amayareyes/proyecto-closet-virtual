import { Calendar, Star } from 'lucide-react';
import './Footer.css';

// Nombres de los meses en español para el encabezado del calendario
const MESES_ES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

// Iniciales de los días de la semana iniciando en domingo
const DIAS_SEMANA = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

// Datos académicos del proyecto
const DATOS_PROYECTO = {
  nombre: 'Closet Virtual',
  materia: 'Desarrollo de Aplicaciones Web en la Nube y Móviles',
  profesor: 'Zeus Emanuel Gutiérrez Cobian',
  integrantes: ['Amaya Itzel Reyes Nuñez', 'Sofia Abigail Aranda Diaz'],
};

/**
 * Construye las celdas del calendario para el mes actual.
 * @param {number} anio - Año actual.
 * @param {number} mes - Índice del mes (0-11).
 * @returns {Array<number|null>} Días del mes con huecos iniciales.
 */
function generarCeldasCalendario(anio, mes) {
  const primerDiaSemana = new Date(anio, mes, 1).getDay();
  const totalDiasMes = new Date(anio, mes + 1, 0).getDate();
  const celdas = [];

  for (let i = 0; i < primerDiaSemana; i += 1) {
    celdas.push(null);
  }
  for (let dia = 1; dia <= totalDiasMes; dia += 1) {
    celdas.push(dia);
  }

  return celdas;
}

/**
 * Pie de página compacto y elegante con créditos académicos y calendario del mes.
 */
function Footer() {
  const fechaActual = new Date();
  const anioActual = fechaActual.getFullYear();
  const mesActual = fechaActual.getMonth();
  const diaHoy = fechaActual.getDate();

  const nombreMesActual = MESES_ES[mesActual];
  const esDiciembre = mesActual === 11;
  const celdasMes = generarCeldasCalendario(anioActual, mesActual);

  return (
    <footer className="footer-contenedor" aria-label="Pie de página del proyecto">
      <div className="footer-contenido">
        {/* Ficha académica compacta */}
        <div className="footer-info">
          <div className="footer-marca-fila">
            <span className="titulo-editorial footer-marca">{DATOS_PROYECTO.nombre}</span>
            <span className="footer-anio">{anioActual}</span>
          </div>

          <dl className="footer-datos">
            <div className="footer-dato">
              <dt>Integrantes</dt>
              <dd>{DATOS_PROYECTO.integrantes.join(' · ')}</dd>
            </div>

            <div className="footer-dato">
              <dt>Materia</dt>
              <dd>{DATOS_PROYECTO.materia}</dd>
            </div>

            <div className="footer-dato">
              <dt>Profesor</dt>
              <dd>{DATOS_PROYECTO.profesor}</dd>
            </div>
          </dl>
        </div>

        {/* Calendario compacto del mes */}
        <section
          className="footer-calendario"
          aria-labelledby="footer-calendario-titulo"
        >
          <div className="calendario-cabecera">
            <h3 id="footer-calendario-titulo" className="calendario-mes">
              <Calendar size={14} strokeWidth={2} aria-hidden="true" />
              <span>
                {nombreMesActual} {anioActual}
              </span>
            </h3>
            <span className="calendario-badge-entrega">4 dic · Entrega</span>
          </div>

          <div className="calendario-semana" aria-hidden="true">
            {DIAS_SEMANA.map((dia, idx) => (
              <span key={`${dia}-${idx}`} className="calendario-dia-semana">
                {dia}
              </span>
            ))}
          </div>

          <div
            className="calendario-grid"
            role="grid"
            aria-label={`Calendario de ${nombreMesActual} ${anioActual}`}
          >
            {celdasMes.map((dia, indice) => {
              if (dia === null) {
                return (
                  <span
                    key={`vacio-${indice}`}
                    className="calendario-celda calendario-celda--vacia"
                    aria-hidden="true"
                  />
                );
              }

              const esHoy = dia === diaHoy;
              const esFechaEntrega = esDiciembre && dia === 4;

              const clasesCelda = [
                'calendario-celda',
                esHoy ? 'calendario-celda--hoy' : '',
                esFechaEntrega ? 'calendario-celda--entrega' : '',
                esHoy && esFechaEntrega ? 'calendario-celda--ambos' : '',
              ]
                .filter(Boolean)
                .join(' ');

              let etiqueta = `${dia} de ${nombreMesActual.toLowerCase()}`;
              if (esHoy && esFechaEntrega) {
                etiqueta += ' (Hoy y Entrega)';
              } else if (esHoy) {
                etiqueta += ' (Hoy)';
              } else if (esFechaEntrega) {
                etiqueta += ' (Fecha de entrega)';
              }

              return (
                <div
                  key={`dia-${dia}`}
                  role="gridcell"
                  className={clasesCelda}
                  title={etiqueta}
                  aria-label={etiqueta}
                >
                  <span>{dia}</span>
                  {esFechaEntrega && (
                    <Star
                      size={7}
                      fill="currentColor"
                      className="calendario-estrella"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>

          <div className="calendario-leyenda">
            <span className="leyenda-item">
              <span className="leyenda-punto leyenda-punto--hoy" aria-hidden="true" />
              Hoy ({diaHoy} {nombreMesActual.slice(0, 3).toLowerCase()})
            </span>
            <span className="leyenda-item">
              <span className="leyenda-punto leyenda-punto--entrega" aria-hidden="true" />
              4 dic · Entrega
            </span>
          </div>
        </section>
      </div>
    </footer>
  );
}

export default Footer;
