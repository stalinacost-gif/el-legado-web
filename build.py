"""Genera el sitio en dist/ a partir de src/, data/ y public/.

Uso:
    python build.py

Variables opcionales (en un archivo .env o en el entorno; ver .env.example):
    GA_MEASUREMENT_ID  ID de Google Analytics 4 (G-XXXXXXXXXX). Si falta, no se carga Analytics.
    SHOW_MONITOR       1 muestra el panel de eventos GA4/SEO de la maqueta; 0 lo oculta (producción).

No usa dependencias externas: solo Python 3.8+.
"""
import json
import os
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC, DATA, PUBLIC, DIST = ROOT / "src", ROOT / "data", ROOT / "public", ROOT / "dist"


def load_env():
    """Lee .env (clave=valor) sin sobrescribir variables ya definidas en el entorno."""
    env_file = ROOT / ".env"
    if env_file.exists():
        for line in env_file.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, value = line.split("=", 1)
            os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


def main():
    load_env()
    ga_id = os.environ.get("GA_MEASUREMENT_ID", "").strip()
    show_monitor = os.environ.get("SHOW_MONITOR", "1").strip() != "0"
    if ga_id and not re.fullmatch(r"G-[A-Z0-9]{4,}", ga_id):
        raise SystemExit(f"GA_MEASUREMENT_ID no tiene formato G-XXXXXXXXXX: {ga_id!r}")

    html = (SRC / "index.src.html").read_text(encoding="utf-8")
    app = (SRC / "app.js").read_text(encoding="utf-8")
    articles = (SRC / "articulos.js").read_text(encoding="utf-8")
    catalog = json.loads((DATA / "catalogo-borrador.json").read_text(encoding="utf-8"))

    # Datos dentro del script: se escapa "</" para no cerrar la etiqueta <script> por accidente.
    catalog_js = json.dumps(catalog, ensure_ascii=False).replace("</", "<\\/")
    app = app.replace("/*ART*/", articles).replace("/*XL*/null", catalog_js)

    if ga_id:
        app = app.replace("GA_ID='G-XXXXXXXXXX'", f"GA_ID='{ga_id}'")
        # La biblioteca se carga después del script en línea, que ya fijó el consentimiento en "denied".
        gtag = f'<script async src="https://www.googletagmanager.com/gtag/js?id={ga_id}"></script>\n</body>'
        html = html.replace("</body>", gtag, 1)

    if not show_monitor:
        html = html.replace("</style>", ".mon-t,.mon{display:none!important}\n</style>", 1)

    if "/*APP*/" not in html:
        raise SystemExit("No se encontró el marcador /*APP*/ en src/index.src.html")
    html = html.replace("/*APP*/", app)

    if DIST.exists():
        shutil.rmtree(DIST)
    shutil.copytree(PUBLIC, DIST)
    (DIST / "index.html").write_text(html, encoding="utf-8")
    (DIST / ".nojekyll").write_text("", encoding="utf-8")

    print("dist/index.html generado")
    print(f"  Google Analytics: {ga_id or 'desactivado (falta GA_MEASUREMENT_ID)'}")
    print(f"  Monitor de eventos: {'visible' if show_monitor else 'oculto'}")


if __name__ == "__main__":
    main()
