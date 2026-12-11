# Instrucciones para agentes de IA (Antigravity, Claude Code, Copilot, etc.)

Proyecto: tienda web de El Legado (derivados porcinos artesanales, Ecuador). Idioma del sitio: español neutro.

## Cómo trabajar
- Edita `src/` y `data/`; nunca `dist/` (se regenera con `python build.py`).
- Después de cada cambio: `python build.py` y revisa `http://localhost:8000` (`python -m http.server 8000 --directory dist`).
- Sin dependencias nuevas sin acordarlo: el build usa solo la biblioteca estándar de Python.

## Reglas del negocio (obligatorias)
- **No inventar datos del negocio**: precios, stock, pesos, presentaciones, registros ARCSA, tiempos de entrega, cadena de frío ni datos legales. Lo que falte va como `[PENDIENTE]` o "Por confirmar".
- Sin reseñas ni testimonios falsos. Sin logos ni fotos de marcas sin permiso.
- Sin gráficos ajenos al rubro (espigas de trigo, pan). El Legado no vende a supermercados ni elabora pan.
- Afirmaciones de salud o nutrición solo con fuente citada en `src/articulos.js` (objeto `R`).
- Respetar el diseño existente (colores, tipografías, componentes); no rediseñar sin autorización.

## Seguridad y privacidad
- Secretos solo en variables de entorno (`.env`, ignorado por Git) o en los secretos del servidor. Nunca en `src/` ni en el repositorio.
- Nunca almacenar ni enviar datos de tarjeta por nuestro servidor; los pedidos se confirman solo con el webhook firmado de la pasarela.
- Sin datos personales en logs ni en URL.
- Analítica solo con consentimiento (Consent Mode v2 ya configurado en `src/app.js`); rechazar debe ser tan fácil como aceptar.
- Textos legales (LOPDP, defensa del consumidor, SRI) son borradores para revisión de un abogado.
