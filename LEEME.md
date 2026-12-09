# FlowRoom – cómo publicarla

## Qué hay en la carpeta
- `index.html` → los 5 juegos (todo el juego en un archivo)
- `config.js` → **TUS DATOS** (email, dirección, NIF, dominio, AdSense). Es el único archivo que debes rellenar.
- `privacidad.html`, `aviso-legal.html`, `cookies.html`, `como-se-juega.html`, `sobre.html`, `contacto.html`, `404.html`
- `comun.js` (pie + aviso de cookies), `estilo.css`, `fuentes.css`, `fonts/` (Inter local)
- `og.png`, `robots.txt`, `sitemap.xml`

## Pasos
1. Abre `config.js` y rellena tus datos (email, dirección, DNI/NIF).
2. Crea un repositorio público en GitHub y sube TODO el contenido de la carpeta.
3. Repo → Settings → Pages → Branch `main` / carpeta `/ (root)` → Save. Te da una URL `https://TUUSUARIO.github.io/REPO/`.
4. Compra un dominio (~10 €/año) y conéctalo en Settings → Pages → Custom domain. Activa "Enforce HTTPS".
5. Con el dominio decidido, busca `flowroom.online` en todos los archivos y sustitúyelo por el tuyo (index, páginas, robots.txt, sitemap.xml) y ponlo también en `config.js`.
6. Pide AdSense (adsense.google.com) con tu dominio. Cuando te aprueben, pon tu `ca-pub-XXXX` en `config.js` → `adsensePub`. El aviso de cookies saldrá solo.
7. Tras la aprobación, en AdSense → Privacidad y mensajes, crea el mensaje de consentimiento de Google (certificado, obligatorio en UE para anuncios personalizados) y desactiva el aviso propio si duplican.
8. Pruébala en tu móvil con internet real (las fotos de Wikimedia).

## Para actualizar después
Edita el archivo, súbelo al repo (commit) y en un minuto está online.
