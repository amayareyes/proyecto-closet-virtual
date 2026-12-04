import './Footer.css';

// Nombres completos de los meses en español para el encabezado del calendario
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

// Abreviaturas de los días de la semana iniciando en domingo
const DIAS_SEMANA = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

// Datos académicos oficiales del proyecto
const DATOS_PROYECTO = {
  nombre: 'Closet Virtual',
  materia: 'Desarrollo de Aplicaciones Web en la Nube y Móviles',
  profesor: 'Zeus Emanuel Gutiérrez Cobian',
  integrantes: [
    'Amaya Itzel Reyes Nuñez',
    'Sofia Abigail Aranda Diaz',
  ],
};

/**
 * Construye la matriz lineal de celdas para el calendario del mes actual.
 * Incluye espacios vacíos iniciales para alinear el primer día con su día de la semana.
 * @param {number} anio - Año en curso (cuatro dígitos).
 * @param {number} mes - Índice del mes actual (0 = enero, 11 = diciembre).
 * @returns {Array<number|null>} Arreglo con los números de día o null en espacios vacíos.
 */
function generarCeldasCalendario(anio, mes) {
  // Día de la semana en que inicia el mes (0 = domingo ... 6 = sábado)
  const primerDiaSemana = new Date(anio, mes, 1).getDay();
  // Último día del mes actual (el día 0 del mes siguiente devuelve el total de días)
  const totalDiasMes = new Date(anio, mes + 1, 0).getDate();

  const celdas = [];

  // Relleno inicial antes del primer día del mes
  for (let i = 0; i < primerDiaSemana; i += 1) {
    celdas.push(null);
  }

  // Inserción de cada día numérico del mes
  for (let dia = 1; dia <= totalDiasMes; dia += 1) {
    celdas.push(dia);
  }

  return celdas;
}

/**
 * Pie de página completo con identidad editorial moodboard, datos académicos
 * del proyecto y un mini calendario dinámico generado con JavaScript nativo.
 */
function Footer() {
  // Obtención de la fecha actual del sistema sin librerías externas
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
        {/* Bloque izquierdo: identidad del proyecto e información académica */}
        <section className="footer-tarjeta footer-info" aria-labelledby="footer-titulo-proyecto">
          <span className="footer-cinta" aria-hidden="true" />

          <div className="footer-cabecera-marca">
            <span className="detalle-script footer-script-etiqueta">
              Proyecto académico
            </span>
            <h2 id="footer-titulo-proyecto" className="titulo-editorial footer-marca">
              {DATOS_PROYECTO.nombre}
            </h2>
            <p className="footer-descripcion">
              Organizador editorial de guardarropa y combinaciones en estética moodboard,
              diseñado para planificar su estilo diario con elegancia.
            </p>
          </div>

          {/* Ficha técnica de la asignatura y equipo */}
          <dl className="footer-ficha">
            <div className="footer-dato">
              <dt>Materia</dt>
              <dd>{DATOS_PROYECTO.materia}</dd>
            </div>

            <div className="footer-dato">
              <dt>Profesor</dt>
              <dd>{DATOS_PROYECTO.profesor}</dd>
            </div>

            <div className="footer-dato footer-dato-integrantes">
              <dt>Integrantes</dt>
              <dd>
                <ul className="footer-lista-integrantes">
                  {DATOS_PROYECTO.integrantes.map((nombre) => (
                    <li key={nombre}>{nombre}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </section>

        {/* Bloque derecho: mini calendario del mes actual con fechas destacadas */}
        <section
          className="footer-tarjeta footer-calendario-tarjeta"
          aria-labelledby="footer-calendario-titulo"
        >
          <span className="footer-cinta" aria-hidden="true" />

          <div className="calendario-encabezado">
            <div>
              <span className="calendario-subtitulo">Calendario del mes</span>
              <h3 id="footer-calendario-titulo" className="titulo-editorial calendario-mes">
                {nombreMesActual} {anioActual}
              </h3>
            </div>
            <span className="calendario-badge-entrega">
              4 dic · Fecha de entrega
            </span>
          </div>

          {/* Encabezados de días de la semana */}
          <div className="calendario-semana" aria-hidden="true">
            {DIAS_SEMANA.map((diaSemana) => (
              <span key={diaSemana} className="calendario-dia-semana">
                {diaSemana}
              </span>
            ))}
          </div>

          {/* Cuadrícula de días del mes actual */}
          <div className="calendario-grid" role="grid" aria-label={`Calendario de ${nombreMesActual} ${anioActual}`}>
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

              // Construcción de clases visuales según estado del día
              const clasesCelda = [
                'calendario-celda',
                esHoy ? 'calendario-celda--hoy' : '',
                esFechaEntrega ? 'calendario-celda--entrega' : '',
                esHoy && esFechaEntrega ? 'calendario-celda--ambos' : '',
              ]
                .filter(Boolean)
                .join(' ');

              // Descripción accesible para lectores de pantalla y tooltip
              let etiquetaDescriptiva = `${dia} de ${nombreMesActual.toLowerCase()}`;
              if (esHoy && esFechaEntrega) {
                etiquetaDescriptiva += ' (Hoy y Fecha de entrega)';
              } else if (esHoy) {
                etiquetaDescriptiva += ' (Hoy)';
              } else if (esFechaEntrega) {
                etiquetaDescriptiva += ' (Fecha de entrega)';
              }

              return (
                <div
                  key={`dia-${dia}`}
                  role="gridcell"
                  className={clasesCelda}
                  title={etiquetaDescriptiva}
                  aria-label={etiquetaDescriptiva}
                >
                  <span className="calendario-numero">{dia}</span>
                  {esFechaEntrega && (
                    <span className="calendario-marca-entrega" aria-hidden="true">
                      ★
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Leyenda explicativa de los marcadores del calendario */}
          <div className="calendario-leyenda">
            <span className="leyenda-item">
              <span className="leyenda-punto leyenda-punto--hoy" aria-hidden="true" />
              Hoy ({diaHoy} de {nombreMesActual.toLowerCase()})
            </span>
            <span className="leyenda-item">
              <span className="leyenda-punto leyenda-punto--entrega" aria-hidden="true" />
              4 de diciembre · Fecha de entrega
            </span>
          </div>
        </section>
      </div>

      {/* Línea de cierre editorial */}
      <div className="footer-pie-inferior">
        <p>
          © {anioActual} {DATOS_PROYECTO.nombre} · Desarrollado con enfoque editorial en React y Vite.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
