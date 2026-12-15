# Andamios Framax SpA · Sitio web

Sitio de Andamios Framax (antes Andamios Caracas). Hecho con Next.js 16, TypeScript, Supabase y Resend, publicado en Vercel desde GitHub.

## Qué hace

- Presenta la nueva marca, con el aviso "Andamios Caracas ahora es Andamios Framax".
- El formulario de cotización (`/api/cotizacion`) valida los datos, guarda un respaldo en Supabase y envía un aviso por correo a Francisco con Resend. Al responder ese correo, la respuesta le llega directo al cliente.
- Tiene botones de WhatsApp con mensajes listos, un catálogo filtrable, una galería, el mapa y SEO básico (metadatos, datos estructurados `LocalBusiness`, `robots.txt` y `sitemap.xml`).
- El sitio está publicado. Con `SITIO_PUBLICO=0`, `proxy.ts` vuelve a pedir la clave de acceso y el sitio no se indexa en Google.

## Desarrollo

```bash
npm install
cp .env.example .env.local   # completar las variables
npm run dev
```

## Variables en Vercel

| Variable | Para qué |
| --- | --- |
| `RESEND_API_KEY` | Envío de correos. |
| `RESEND_FROM_EMAIL` | Remitente con el dominio verificado, por ejemplo `Andamios Framax <contacto@andamiosframax.com>`. Sin dominio verificado, Resend solo entrega al correo de tu cuenta. |
| `CONTACT_TO_EMAIL` | Destino de las cotizaciones. Si está vacío, usa `f.munoz1606@gmail.com`. |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Respaldo de cotizaciones (opcional). Crear la tabla con `supabase/migrations/`. |
| `NEXT_PUBLIC_SITE_URL` | URL pública final, para el SEO. |
| `SITIO_PUBLICO` | Vacío: sitio publicado, sin clave y visible para Google. `0`: vuelve a pedir la clave y lo oculta de Google. |
| `ACCESO_CLAVE_SHA256` | Opcional: hash SHA-256 (en minúsculas) de otra clave de acceso. |

## Lanzamiento

1. Verificar `andamiosframax.com` en Resend y poner `RESEND_FROM_EMAIL`.
2. En Vercel → Domains, `www.andamiosframax.com` es el principal; `andamiosframax.com` y `andamioscaracas.cl` redirigen (308) a `www.andamiosframax.com`.
3. El sitio ya está publicado sin clave (`SITIO_PUBLICO` vacío).
4. Dar de alta el sitio en Google Search Console y enviar el `sitemap.xml`.
