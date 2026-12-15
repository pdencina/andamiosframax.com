import { NextResponse, type NextRequest } from 'next/server'

// Acceso con clave mientras el sitio no está publicado.
// El sitio está abierto para todos; con SITIO_PUBLICO=0 en Vercel vuelve a pedir clave.
// Los logos quedan libres porque los usa la propia pantalla de acceso.

export const config = {
  matcher: ['/((?!_next/static|_next/image|assets/logos/|favicon.ico).*)'],
}

// SHA-256 de la clave en minúsculas (no distingue mayúsculas de minúsculas).
// Se puede reemplazar con la variable ACCESO_CLAVE_SHA256.
const CLAVE_SHA256_POR_DEFECTO = '1b8d506ea28f2306eddece1562d1cb7d07dca2deca73e085ffc4b6d50baddbb9'
const COOKIE = 'fx_acceso'
const DIAS = 30
const RUTA_LOGIN = '/__acceso'
const WHATSAPP = '56949616038'

async function sha256(texto: string) {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(texto))
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

export async function proxy(request: NextRequest) {
  if (process.env.SITIO_PUBLICO !== '0') return NextResponse.next()

  const claveHash = process.env.ACCESO_CLAVE_SHA256 || CLAVE_SHA256_POR_DEFECTO
  const token = await sha256(claveHash + '|fx-acceso-v1')
  const { pathname } = request.nextUrl

  if (pathname === RUTA_LOGIN && request.method === 'POST') {
    let clave = ''
    try {
      const form = await request.formData()
      clave = String(form.get('clave') || '').trim().toLowerCase()
    } catch {}
    if (clave && (await sha256(clave)) === claveHash) {
      const res = NextResponse.redirect(new URL('/', request.url), 303)
      res.cookies.set(COOKIE, token, {
        path: '/',
        maxAge: DIAS * 86400,
        httpOnly: true,
        secure: true,
        sameSite: 'lax',
      })
      res.headers.set('Cache-Control', 'no-store')
      return res
    }
    return pantalla(true)
  }

  if (request.cookies.get(COOKIE)?.value === token) {
    if (pathname === RUTA_LOGIN) return NextResponse.redirect(new URL('/', request.url), 303)
    return NextResponse.next()
  }

  if (pathname.startsWith('/api/')) {
    return NextResponse.json({ ok: false, error: 'Acceso privado.' }, { status: 401 })
  }
  return pantalla(false)
}

function pantalla(error: boolean) {
  const msg = encodeURIComponent(
    'Hola Pablo, quisiera la clave para ver el nuevo sitio web de Andamios Framax.'
  );
  const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#0e2a47">
<title>Acceso privado · Andamios Framax</title>
<link rel="icon" type="image/svg+xml" href="/assets/logos/framax/isotipo-app.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Montserrat:wght@700;800&display=swap" rel="stylesheet">
<style>
  :root{--blue:#1f6fc5;--blue-dark:#17589e;--navy:#0e2a47;--navy-3:#091d33;--yellow:#f2b705;--wa:#25d366}
  *{box-sizing:border-box;margin:0;padding:0}
  body{min-height:100vh;min-height:100dvh;display:grid;place-items:center;padding:24px;
    font-family:Inter,system-ui,sans-serif;color:var(--navy);
    background:radial-gradient(1200px 600px at 85% -10%,rgba(31,111,197,.45),transparent 60%),
      linear-gradient(160deg,var(--navy) 0%,var(--navy-3) 100%)}
  body::before{content:"";position:fixed;inset:auto -120px -160px auto;width:560px;height:560px;
    background:url(/assets/logos/framax/isotipo-negativo.svg) center/contain no-repeat;opacity:.06;pointer-events:none}
  .card{position:relative;width:100%;max-width:420px;background:#fff;border-radius:20px;overflow:hidden;
    box-shadow:0 30px 80px rgba(0,0,0,.35);animation:in .5s ease both}
  .card::before{content:"";display:block;height:5px;background:linear-gradient(90deg,var(--blue),var(--yellow))}
  .in{padding:34px 32px 30px}
  .logo{display:block;height:46px;margin-bottom:26px}
  .lock{display:inline-flex;align-items:center;gap:8px;font-size:.72rem;font-weight:600;letter-spacing:.12em;
    text-transform:uppercase;color:var(--blue);background:#eaf2fb;padding:6px 12px;border-radius:99px;margin-bottom:14px}
  h1{font-family:Montserrat,sans-serif;font-weight:800;font-size:1.55rem;line-height:1.2;margin-bottom:8px}
  p{color:#56687d;font-size:.95rem;line-height:1.55}
  form{margin-top:22px}
  label{display:block;font-size:.82rem;font-weight:600;margin-bottom:8px}
  .field{display:flex;align-items:center;border:1.5px solid #d5e1ee;border-radius:12px;transition:border-color .2s,box-shadow .2s}
  .field:focus-within{border-color:var(--blue);box-shadow:0 0 0 4px rgba(31,111,197,.15)}
  .field.err{border-color:#d64545}
  input{flex:1;min-width:0;border:0;outline:0;background:none;font:inherit;font-size:1rem;padding:14px 16px;color:var(--navy)}
  .eye{border:0;background:none;padding:0 14px;cursor:pointer;color:#56687d;display:flex;align-items:center}
  .eye:hover{color:var(--blue)}
  .error{display:flex;gap:6px;align-items:center;color:#c23434;font-size:.85rem;font-weight:500;margin-top:10px}
  .btn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;border:0;border-radius:12px;
    font:600 1rem Inter,sans-serif;padding:14px 18px;cursor:pointer;text-decoration:none;transition:transform .15s,background .2s}
  .btn:hover{transform:translateY(-1px)}
  .primary{margin-top:16px;background:var(--blue);color:#fff}
  .primary:hover{background:var(--blue-dark)}
  .sep{display:flex;align-items:center;gap:12px;margin:24px 0 16px;color:#8597ab;font-size:.82rem}
  .sep::before,.sep::after{content:"";flex:1;height:1px;background:#e3eaf2}
  .wa{background:#f0fbf4;color:#127a3b;border:1.5px solid #bfe9cf}
  .wa:hover{background:#e3f7ea}
  .wa svg{flex:none}
  .foot{margin-top:18px;text-align:center;font-size:.78rem;color:#8597ab}
  @keyframes in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
  @media (max-width:420px){.in{padding:28px 22px 24px}h1{font-size:1.35rem}}
  @media (prefers-reduced-motion:reduce){.card{animation:none}.btn{transition:none}}
</style>
</head>
<body>
<main class="card">
  <div class="in">
    <img class="logo" src="/assets/logos/framax/logo-horizontal.svg" alt="Andamios Framax SpA">
    <span class="lock">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
      Acceso privado
    </span>
    <h1>Nuevo sitio en preparación</h1>
    <p>El nuevo sitio de Andamios Framax todavía no está publicado. Ingresa la clave para verlo.</p>
    <form method="post" action="${RUTA_LOGIN}">
      <label for="clave">Clave de acceso</label>
      <div class="field${error ? ' err' : ''}">
        <input id="clave" name="clave" type="password" autocomplete="current-password" required autofocus
          ${error ? 'aria-invalid="true" aria-describedby="err"' : ''}>
        <button class="eye" type="button" aria-label="Mostrar clave" onclick="var i=document.getElementById('clave');var s=i.type==='password';i.type=s?'text':'password';this.setAttribute('aria-label',s?'Ocultar clave':'Mostrar clave')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>
        </button>
      </div>
      ${error ? '<p class="error" id="err" role="alert">Clave incorrecta. Revísala e inténtalo de nuevo.</p>' : ''}
      <button class="btn primary" type="submit">Entrar</button>
    </form>
    <div class="sep">¿No tienes la clave?</div>
    <a class="btn wa" href="https://wa.me/${WHATSAPP}?text=${msg}" target="_blank" rel="noopener">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8.2 8.2 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.8.4 3.5 3.5 0 0 0-1.1 2.6 6 6 0 0 0 1.3 3.2 13.8 13.8 0 0 0 5.3 4.7c2 .8 2.7.9 3.7.7a3.1 3.1 0 0 0 2-1.4 2.5 2.5 0 0 0 .2-1.4c-.1-.1-.3-.2-.6-.3zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.8 9.8 0 1 1 8.3 4.6zm8.4-18.2A11.8 11.8 0 0 0 1.7 17.8L0 24l6.3-1.7A11.8 11.8 0 0 0 24 12a11.7 11.7 0 0 0-3.6-8.4z"/></svg>
      Pídele la clave a Pablo por WhatsApp
    </a>
    <p class="foot">Andamios Framax SpA · antes Andamios Caracas</p>
  </div>
</main>
</body>
</html>`;
  return new Response(html, {
    status: 401,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}
