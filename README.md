# El Legado · Tienda web (maqueta)

Sitio de una sola página de **El Legado**: manteca de cerdo artesanal, mapahuira, chicharrón, cortes al vacío y platos tradicionales. Planta en Ambato; local en el Mercado República de Argentina, Pelileo (martes y sábados, 7:00–19:00).

Estado: **maqueta funcional (Fase 0–1)**. Muchos datos del negocio están marcados como *Por confirmar* o `[PENDIENTE]`. Ver [PENDIENTES.md](PENDIENTES.md).

## Qué incluye

- Portada con el diseño trabajado: cabecera con franja informativa y menú desplegable, catálogo, mayoristas (B2B), catering, blog, puntos de venta y contacto.
- Página propia por producto (ficha técnica, presentaciones, agregar al carrito, preguntas frecuentes, datos estructurados para SEO).
- Carrito (guardado en el navegador) y pago en 3 pasos **simulado**: no cobra ni guarda datos de tarjeta.
- 10 artículos de blog con citas y referencias (borradores para revisión profesional).
- Eventos de Google Analytics 4 para comercio electrónico, con modo de consentimiento v2 y banner de cookies (rechazar es tan fácil como aceptar).
- Panel "monitor" que muestra en pantalla cada evento GA4 y la vista previa SEO (útil en la maqueta; se oculta en producción).

## Estructura

```
el-legado-web/
├── src/
│   ├── index.src.html   Plantilla HTML y estilos (contiene el marcador /*APP*/)
│   ├── app.js           Lógica: catálogo, rutas, carrito, checkout, SEO, analítica
│   └── articulos.js     Textos del blog y referencias bibliográficas
├── data/
│   ├── catalogo-borrador.json   Catálogo extraído del Excel (20 productos)
│   └── catalogo-borrador.csv    El mismo catálogo en CSV (variantes y SKU)
├── public/img/          Fotos del sitio
├── extras/comparacion-cabecera.html   Comparación de las 4 cabeceras (referencia)
├── build.py             Une todo y genera dist/
├── .env.example         Plantilla de configuración (copiar como .env)
├── .github/workflows/pages.yml   Publicación automática en GitHub Pages
└── .vscode/tasks.json   Tareas para construir y ver el sitio en el editor
```

`dist/` es generado: no se edita a mano y no se sube a GitHub.

## Requisitos

- **Python 3.8 o superior** (no necesita librerías adicionales). Comprobar con `python --version`.
- Para subir a GitHub: una cuenta de GitHub y **Git** (o GitHub Desktop).

## Abrir en Antigravity

1. Descomprime el ZIP.
2. En Antigravity: **File > Open Folder** y elige la carpeta `el-legado-web`.
3. Abre la terminal integrada y ejecuta:

   ```bash
   python build.py
   python -m http.server 8000 --directory dist
   ```

4. Abre <http://localhost:8000> en el navegador.

También puedes usar las tareas del editor: **Terminal > Run Task > "Ver sitio en el navegador (localhost:8000)"**.

> Abrir `dist/index.html` con doble clic también funciona, pero algunos navegadores bloquean funciones en archivos locales. El servidor local es lo recomendado.

## Cómo editar

| Quiero cambiar…                         | Archivo                          |
|-----------------------------------------|----------------------------------|
| Textos, secciones o estilos de la portada | `src/index.src.html`           |
| Productos, precios, presentaciones      | `src/app.js` (arreglo `P`) y `data/catalogo-borrador.json` |
| Artículos del blog y sus fuentes        | `src/articulos.js`               |
| Fotos                                   | `public/img/` (mismo nombre de archivo) |

Después de cada cambio, ejecuta `python build.py` y recarga el navegador.

Regla del proyecto: **no inventar datos del negocio** (precios, stock, pesos, registros ARCSA, tiempos de entrega, cadena de frío, datos legales). Lo que falte se marca como `[PENDIENTE]` o *Por confirmar*.

## Configuración (.env)

1. Copia `.env.example` como `.env`.
2. Completa:
   - `GA_MEASUREMENT_ID`: el ID de tu propiedad GA4 (formato `G-XXXXXXXXXX`). Si lo dejas vacío, Analytics no se carga.
   - `SHOW_MONITOR`: `1` para ver el panel de eventos (maqueta), `0` para ocultarlo (producción).
3. Ejecuta `python build.py`.

El archivo `.env` está en `.gitignore`: nunca se sube a GitHub. No guardes claves ni contraseñas en `src/`.

## Subir a GitHub

### Opción A: desde la terminal de Antigravity

1. En GitHub, crea un repositorio **vacío** (sin README), por ejemplo `el-legado-web`.
2. En la terminal, dentro de la carpeta del proyecto:

   ```bash
   git init
   git add .
   git commit -m "Maqueta inicial de la tienda El Legado"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/el-legado-web.git
   git push -u origin main
   ```

   Cambia `TU-USUARIO` por tu usuario de GitHub. Git te pedirá iniciar sesión en GitHub en tu navegador; no pegues contraseñas ni tokens en ningún chat.

### Opción B: GitHub Desktop

**File > Add local repository**, elige la carpeta, crea el primer commit y pulsa **Publish repository**.

> Si subes los archivos arrastrándolos en la web de GitHub, la carpeta `.github` puede quedar fuera porque empieza con punto. Usa la opción A o B.

## Publicar con GitHub Pages (gratis)

1. En el repositorio: **Settings > Pages > Build and deployment > Source: GitHub Actions**.
2. (Opcional) **Settings > Secrets and variables > Actions > Variables**:
   - `GA_MEASUREMENT_ID` = tu ID de GA4.
   - `SHOW_MONITOR` = `0` para ocultar el panel de la maqueta.
3. Cada vez que subas cambios a `main`, la pestaña **Actions** construye y publica el sitio. La dirección aparece en **Settings > Pages** (por ejemplo `https://TU-USUARIO.github.io/el-legado-web/`).

## Lo que esta maqueta todavía NO es

- **El pago es simulado.** Para cobrar de verdad hace falta un servidor y una pasarela (Fase 3). Los pedidos solo se confirmarán con el *webhook* firmado de la pasarela; los datos de tarjeta nunca pasarán por nuestro servidor.
- **Textos legales** (privacidad LOPDP, términos, devoluciones, facturación SRI): pendientes de redacción y revisión por un abogado.
- **SEO en producción:** el sitio usa rutas con `#`. Para que Google indexe cada producto y artículo como página propia, la Fase 3 debe generar páginas prerenderizadas.

## Créditos

Iconos: [Lucide](https://lucide.dev) (licencia ISC). Tipografías: Playfair Display y Nunito Sans (Google Fonts, licencia OFL). Fotos: material proporcionado por El Legado.
