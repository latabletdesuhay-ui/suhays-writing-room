# ☆ Suhay's! Writing Room ☆

A little corner of the internet for people who love writing: guides, quick notes, writing prompts, tools and inspiration. Y2K / early-2000s style, built with plain HTML, CSS and a little JavaScript (no frameworks, nothing to install).

## Estructura

```
├── index.html     → la página principal
├── style.css      → todos los estilos
├── script.js      → generador de prompts y contador de visitas
├── 404.html       → página de error
├── favicon.svg    → icono de la pestaña
└── .nojekyll      → le dice a GitHub Pages que sirva los archivos tal cual
```

## Cómo publicarla en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `suhays-writing-room`) y déjalo en **Public**.
2. Sube todos los archivos de esta carpeta (**Add file → Upload files**). `index.html` tiene que quedar en la raíz del repositorio, no dentro de otra carpeta.
3. Ve a **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**, rama **main** y carpeta **/ (root)**. Pulsa **Save**.
5. Espera 1–2 minutos. Tu web estará en `https://TU-USUARIO.github.io/suhays-writing-room/`.

> **Truco:** si llamas al repositorio exactamente `TU-USUARIO.github.io`, la web se publica en `https://TU-USUARIO.github.io/` (sin el nombre del repo al final).

### Si el repo NO se llama `TU-USUARIO.github.io`

Abre `404.html` y cambia esta línea para que el botón de volver funcione:

```js
var BASE = "/suhays-writing-room/";   // el nombre de tu repo, entre barras
```

## Ver la página en tu ordenador

Haz doble clic en `index.html` y se abrirá en el navegador.

## Cómo editarla

- **Textos y secciones:** `index.html`.
- **Colores:** las variables que están al principio de `style.css` (`--pink`, `--purple`, `--blue`...).
- **Prompts de escritura:** la lista `prompts` en `script.js`. Añade más líneas entre comillas y separadas por comas.

## Notas

- El contador "YOUR VISITS" solo cuenta las visitas desde el navegador de cada persona (no es un contador global).
- Las animaciones se reducen solas si el dispositivo tiene activada la opción de "reducir movimiento".
