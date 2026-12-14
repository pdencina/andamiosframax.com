# Andamios Framax SpA · Sitio web

Sitio de Andamios Framax (antes Andamios Caracas). Hecho con Next.js 16, TypeScript, Supabase y Resend, publicado en Vercel desde GitHub.

## Qué hace

- Presenta la nueva marca, con el aviso "Andamios Caracas ahora es Andamios Framax".
- El formulario de cotización (`/api/cotizacion`) valida los datos, guarda un respaldo en Supabase y envía un aviso por correo a Francisco con Resend. Al responder ese correo, la respuesta le llega directo al cliente.
- Tiene botones de WhatsApp con mensajes listos, un catálogo filtrable, una galería, el mapa y SEO básico (metadatos, datos estructurados `LocalBusiness`, `robots.txt` y `sitemap.xml`).
- Mientras es propuesta, `proxy.ts` pide la clave de acceso y el sitio no se indexa en Google.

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
| `SITIO_PUBLICO` | Poner `1` al lanzar: quita la clave, la cinta de propuesta y el bloqueo de Google. |
| `ACCESO_CLAVE_SHA256` | Opcional: hash SHA-256 (en minúsculas) de otra clave de acceso. |

## Lanzamiento

1. Verificar `andamiosframax.com` en Resend y poner `RESEND_FROM_EMAIL`.
2. Agregar `andamiosframax.com` (principal), `www.andamiosframax.com` y `andamioscaracas.cl` en Vercel → Domains; `www` y `andamioscaracas.cl` redirigen (308) a `andamiosframax.com`.
3. Poner `SITIO_PUBLICO=1` y `NEXT_PUBLIC_SITE_URL` con el dominio final, y volver a publicar.
4. Dar de alta el sitio en Google Search Console y enviar el `sitemap.xml`.
