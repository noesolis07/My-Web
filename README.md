# Portafolio Web — Noé Neftalí Solís Martín

Portafolio personal *one-page*, estático y responsivo, construido con HTML5, CSS3 y JavaScript puro (sin frameworks ni pasos de compilación). Su identidad visual está alineada con **KRONK-OS** (obsidiana `#0A0B0E`, superficies `#12141A` y acento mint `#2DD4BF`).

## Estructura del proyecto

```text
My-Web/
├── index.html                 # Documento principal con todas las secciones
├── styles.css                 # Tema oscuro KRONK-OS, layout responsivo y micro-interacciones
├── script.js                  # Menú móvil, filtros, portapapeles e IntersectionObserver
├── README.md
├── .gitignore
└── assets/
    ├── icons/
    │   └── favicon.svg        # Favicon minimalista NS
    └── img/
        └── README.txt         # Capturas opcionales de proyectos
```

## Personalización rápida

1. **Capturas de proyectos:** agrega las imágenes en `assets/img/` y reemplaza el bloque `.project-media` correspondiente en `index.html` por una etiqueta `<img>` (el estilo ya respeta la proporción `16 / 10` con `object-fit: cover`).
2. **Enlaces de proyectos:** actualiza los `href` de los botones de repositorio/demo en cada tarjeta de `#proyectos`.

## Vista previa local

Puedes abrir `index.html` directamente en el navegador o levantar un servidor estático ligero:

```bash
python -m http.server 8000
```

Luego visita `http://localhost:8000`.

## Publicar gratis en GitHub Pages

1. Ve a tu repositorio `https://github.com/noesolis07/My-Web` → **Settings → Pages**.
2. En **Build and deployment**, selecciona:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
3. Guarda los cambios. En 1–2 minutos el sitio estará disponible en:
   - `https://noesolis07.github.io/My-Web/`
