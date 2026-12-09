# Propuesta web · Andamios Framax SpA (antes Andamios Caracas)

Propuesta de rediseño del sitio. Página estática (HTML + CSS + JS en `index.html`), sin dependencias ni build.

- `assets/logos/` — logos SVG de Andamios Framax y Andamios Caracas
- `assets/img/` — fotos de montajes

Contacto por WhatsApp (wa.me) y correo (mailto). Para recibir el formulario directo en el correo en producción, se puede conectar Formspree o EmailJS.

Despliegue: Vercel, como sitio estático (sin comando de build).

## Acceso con clave

`middleware.js` (Vercel Routing Middleware) protege todo el sitio: sin la cookie de acceso muestra una pantalla para ingresar la clave, con un botón para pedirla por WhatsApp. La clave se guarda solo como hash SHA-256 (en minúsculas). Para cambiarla, reemplaza `CLAVE_SHA256` por el hash de la nueva clave en minúsculas.
