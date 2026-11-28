# Portfolio · Nicolás Eschoyez

[![Ver portfolio online](https://img.shields.io/badge/VER%20PORTFOLIO-SITIO%20WEB-0F766E?style=for-the-badge&logo=githubpages&logoColor=white)](https://nicolaseschoyez.github.io/)

**[🌐 Abrir mi portfolio publicado](https://nicolaseschoyez.github.io/)**

Portfolio personal estático con HTML, CSS y JavaScript, sin frameworks ni servicios externos necesarios para ejecutarlo.

## Abrir y verificar

Abrí **`index.html`** con tu navegador (doble clic). También podés servir la carpeta con `python -m http.server 8000` y visitar `http://localhost:8000`.

## Editar sin romper el diseño

- **Colores y tema:** `css/main.css`, variables de `:root`.
- **Proyectos:** `src/sections/projects.html`. Copiá un bloque `.project-big-card` y actualizá su contenido y enlaces.
- **Tecnologías:** `src/sections/skills.html`. Cada fila repite los elementos dos veces para el carrusel continuo; el segundo grupo está oculto para lectores de pantalla.
- **Logo nuevo:** agregar el SVG a `js/logos.js` y usar `data-logo="nombre"` donde corresponda.
- **Texto general, presentación, formación y contacto:** `src/index.template.html`.
- **CV:** enlaces directos a [CV Datos](https://drive.google.com/file/d/17eSRCQQytbzdnbi2AZzuZpRX7f6Y2cBY/view?usp=drivesdk) y [CV Análisis Funcional](https://drive.google.com/file/d/169zBFgnn3N0QyZ_TZ9BwXevVv66yMLNf/view?usp=drivesdk) en `src/index.template.html`. Para reemplazarlos, actualizá allí las URL y ejecutá `python scripts/build.py`.
- **GitHub:** enlace al perfil en la navegación y en el pie de página (`src/index.template.html`). En SeCyT, el enlace al código y el de la demo están en `src/sections/projects.html`.

### Importante: generar el HTML final

Después de editar un archivo en `src/`, ejecutá:

```bash
python scripts/build.py
```

Esto actualiza `index.html` y deja la web **lista para abrir sin servidor**. No hay carga dinámica de secciones ni dependencia de Node.js.

Para comprobar que no te olvidaste de generar el archivo:

```bash
python scripts/build.py --check
python scripts/validate.py
```

No edites directamente las secciones extraídas dentro de `index.html`, porque se regeneran desde `src/`.

## Estructura

```text
portfolio-nico/
├── index.html                # Sitio final autogenerado
├── src/
│   ├── index.template.html   # Presentación, sobre mí, contacto
│   └── sections/
│       ├── skills.html       # Tecnologías
│       └── projects.html     # Tarjetas de proyectos
├── css/                     # Estilos organizados por sección
├── js/
│   ├── logos.js             # Catálogo SVG
│   └── main.js              # Animación reveal y navegación
├── assets/favicon.svg
├── scripts/build.py         # Generador sin dependencias
└── scripts/validate.py      # Validación de enlaces y estructura
```

## Consideraciones

- Los proyectos mostrados son **académicos o de formación**; la demo SeCyT no es un sistema institucional de producción.
- Enlaces de SeCyT actualizados a GitHub Pages y su repositorio.
- No se atribuyen certificaciones terminadas ni niveles de inglés superiores a los documentados.
- `index.html` sigue siendo una web estática y funciona en GitHub Pages, Netlify y alojamiento HTML tradicional.
