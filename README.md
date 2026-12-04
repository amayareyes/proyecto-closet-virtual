# Closet Virtual

> Organizador de ropa y outfits con estilo moodboard.

## Descripción
Closet Virtual es una aplicación web que funciona como un clóset digital. Permite registrar prendas, organizarlas por categoría, combinarlas en outfits y guardar las combinaciones favoritas, todo con una interfaz visual inspirada en los moodboards.

## Problema que resuelve
Con frecuencia olvidamos las prendas que tenemos y dedicamos mucho tiempo a decidir qué ponernos. Closet Virtual centraliza el guardarropa en un solo lugar y facilita la creación de combinaciones.

## Integrantes
| Nombre | Rol | Responsabilidades |
|---|---|---|
| Amaya Itzel Reyes Nuñez | Líder técnico y Frontend | Estructura base, sistema de diseño, rediseño de la interfaz, pantallas de Inicio, Mi Clóset, Creador de outfits y Favoritos, despliegue en Vercel, video y PDF final |
| Sofia Abigail Aranda Diaz | Funcionalidad y Documentación | Catálogo de prendas, formulario de registro de prendas, diagrama de pantallas, README (funcionalidades y capturas) y presentación del video |

**Materia:** Desarrollo de Aplicaciones Web en la Nube y Móviles
**Profesor:** Zeus Emanuel Gutiérrez Cobian

## Tecnologías utilizadas
- **React 18 + Vite:** interfaz modular basada en componentes.
- **React Router:** navegación entre pantallas.
- **React Context + localStorage:** manejo de estado y persistencia de datos en el navegador, sin backend.
- **CSS propio con variables (tokens):** sistema de diseño con paleta rosa y tipografías editoriales.
- **lucide-react:** biblioteca de íconos.
- **Google Fonts:** Cormorant Garamond, Jost y Dancing Script.
- **GitHub y Vercel:** control de versiones y despliegue.

## Herramientas de IA utilizadas
- **Google Antigravity (Gemini):** generación y rediseño del código de la aplicación.
- **Claude (Anthropic):** planeación del proyecto, diseño del sistema visual, redacción de prompts y organización del trabajo del equipo.

## Prompts principales
1. **Estructura base:** se solicitó una aplicación React + Vite con sistema de diseño (paleta y tipografías), cinco rutas, componentes (Navbar, Footer, TarjetaPrenda), datos de ejemplo y un contexto con localStorage.
2. **Pie de página, Inicio y Favoritos:** se pidió un pie de página con integrantes, materia, profesor y calendario, un "Outfit del día" con botón para generar otro y un estado vacío en Favoritos.
3. **Creador de outfits:** se pidió un selector por categoría, un lienzo tipo moodboard, combinación aleatoria y guardado con validación.
4. **Rediseño de interfaz:** se solicitó una estética de aplicación real, con nueva paleta y tipografía, íconos SVG, navegación inferior en móvil, búsqueda y modal de detalle.

Los resultados de cada prompt se revisaron y probaron manualmente antes de cada commit.

## Funcionalidades
_(se completa después)_

## Estructura del proyecto
```
proyecto-closet-virtual/
├── public/img/        Fotografías del catálogo
├── docs/              Diagrama de pantallas y capturas
├── src/
│   ├── components/    Navbar, Footer, TarjetaPrenda
│   ├── context/       ClosetContext.jsx (estado global y localStorage)
│   ├── data/          prendas.js (catálogo de ejemplo)
│   ├── pages/         Inicio, MiCloset, AgregarPrenda, CreadorOutfits, Favoritos
│   ├── styles/        tokens.css y global.css
│   ├── App.jsx        rutas
│   └── main.jsx       punto de entrada
├── vercel.json        configuración de rutas para el despliegue
└── README.md
```

## Instalación y ejecución
1. Clonar: `git clone https://github.com/amayareyes/proyecto-closet-virtual.git`
2. Entrar a la carpeta: `cd proyecto-closet-virtual`
3. Instalar dependencias: `npm install`
4. Ejecutar: `npm run dev` y abrir `http://localhost:5173`

**Aplicación desplegada:** https://proyecto-closet-virtual.vercel.app

## Capturas de pantalla
_(se completa después)_

## Conclusiones
_(se completa después)_
