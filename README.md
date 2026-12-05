# Closet Virtual

> Organizador de ropa y outfits con estilo moodboard.

## Descripción

Closet Virtual es una aplicación web que funciona como un clóset digital. Permite registrar prendas, organizarlas por categoría, combinarlas en outfits y guardar las combinaciones favoritas, todo con una interfaz visual inspirada en los moodboards.

## Problema que resuelve

Con frecuencia olvidamos las prendas que tenemos y dedicamos mucho tiempo a decidir qué ponernos. Closet Virtual centraliza el guardarropa en un solo lugar y facilita la creación de combinaciones.

## Integrantes

| Nombre | Rol | Responsabilidades |
|---|---|---|
| Amaya Itzel Reyes Nuñez | Líder técnico y Frontend | Estructura base, sistema de diseño, rediseño de la interfaz, pantallas de Inicio, Mi Clóset, Creador de outfits y Favoritos, despliegue en Vercel, video y PDF final. |
| Sofia Abigail Aranda Diaz | Funcionalidad y Documentación | Catálogo de prendas, formulario de registro de prendas, diagrama de pantallas, README (funcionalidades y capturas) y presentación del video. |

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

- **Inicio:** presenta una vista general de la aplicación y muestra un outfit del día con prendas sugeridas. Permite generar otra combinación con el botón «Otro outfit» o guardar la propuesta para consultarla después.
- **Mi Clóset:** permite visualizar y organizar las prendas registradas en el guardarropa digital.
- **Agregar prenda:** cuenta con un formulario para registrar nuevas prendas, incluyendo su nombre, categoría, color, ocasión y fotografía. También valida los campos obligatorios antes de guardar.
- **Creador de outfits:** permite combinar prendas de distintas categorías para crear outfits y guardarlos con un nombre y una ocasión.
- **Favoritos:** permite consultar los outfits guardados y quitarles la marca de favoritos cuando sea necesario.
- **Almacenamiento local:** utiliza localStorage para conservar las prendas y los outfits registrados en el navegador.

Las 12 fotografías del catálogo fueron tomadas por las integrantes del equipo, por lo que no requieren atribución a terceros.

## Estructura del proyecto

```text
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

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/amayareyes/proyecto-closet-virtual.git
   ```

2. Entrar a la carpeta:

   ```bash
   cd proyecto-closet-virtual
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Ejecutar la aplicación:

   ```bash
   npm run dev
   ```

5. Abrir en el navegador:

   ```text
   http://localhost:5173
   ```

**Aplicación desplegada:** https://proyecto-closet-virtual.vercel.app

## Capturas de pantalla

A continuación, se muestran las principales pantallas de Closet Virtual y el diagrama que representa la organización y navegación de la aplicación.

### Diagrama de pantallas

![Diagrama de pantallas](docs/diagrama-pantallas.png)

### 1. Inicio

En esta pantalla se muestra el outfit del día con diferentes prendas sugeridas. También permite generar otra combinación o guardar el outfit.

![Página de inicio](docs/capturas/inicio.png)

### 2. Mi Clóset

Permite visualizar las prendas registradas y consultar el guardarropa organizado por categorías.

![Mi Clóset](docs/capturas/mi-closet.png)

### 3. Agregar prenda

Contiene el formulario para registrar nuevas prendas, agregar sus características y seleccionar una fotografía.

![Agregar prenda](docs/capturas/agregar-prenda.png)

### 4. Creador de outfits

En esta sección se pueden seleccionar diferentes prendas para crear combinaciones y guardarlas como outfits.

![Creador de outfits](docs/capturas/creador-outfits.png)

### 5. Favoritos

Muestra los outfits que se han guardado como favoritos para poder consultarlos posteriormente.

![Favoritos](docs/capturas/favoritos.png)

## Conclusiones

**Amaya Itzel Reyes Nuñez:**

Elegimos este proyecto porque a las dos nos gusta mucho la ropa y tenemos bastantes prendas, pero muchas veces no sabemos qué ponernos o nos cuesta trabajo encontrar combinaciones diferentes. Por eso nos pareció buena idea crear una aplicación que nos ayudara a organizar nuestro clóset y aprovechar mejor la ropa que ya tenemos. Durante el desarrollo aprendí a trabajar con React, mejorar el diseño de una página y organizar sus diferentes secciones. También hubo detalles que tuvimos que corregir durante el proceso, pero logramos terminar una aplicación que cumple con la idea que teníamos y que nos gustó mucho cómo quedó.

**Sofia Abigail Aranda Diaz:**

Me gustó mucho trabajar en este proyecto porque es una idea que realmente utilizaría. Muchas veces tenemos ropa de sobra, pero al momento de arreglarnos sentimos que no tenemos nada que ponernos o terminamos usando las mismas combinaciones. Con Closet Virtual buscamos hacer más fácil esa parte, teniendo nuestras prendas organizadas y pudiendo crear diferentes outfits. Durante el trabajo aprendí a utilizar mejor las herramientas que vimos en clase, a trabajar con GitHub y a integrar las funciones que me correspondieron. También aprendí que desarrollar una aplicación lleva tiempo, porque hay que probar, corregir y revisar que todo funcione. Estoy contenta con el resultado y con haber podido crear algo que surgió de una situación que nos pasa en la vida diaria.

---

**Repositorio de GitHub:** https://github.com/amayareyes/proyecto-closet-virtual

**Aplicación en Vercel:** https://proyecto-closet-virtual.vercel.app