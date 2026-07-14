# Halcory · Guía de implementación (para publicar)

Tu plataforma está lista en código. Estos son los pasos para ponerla "en vivo" y conectar lo que requiere una cuenta externa. Ninguno es complejo.

## 1. Dominio y hosting
- Compra/usa **halcory.com** y sube la carpeta `Halcory Web/` a un hosting estático.
- Opciones gratuitas o económicas: **Netlify, Vercel o Cloudflare Pages** (arrastras la carpeta y queda en línea).
- El archivo principal es `index.html`. Las demás páginas ya están enlazadas con rutas relativas.

## 2. Formulario de cotización → que llegue a tu correo
Hoy el cotizador abre WhatsApp con el mensaje listo (funciona perfecto). Para además **recibir cada solicitud por correo**:
1. Crea una cuenta gratis en **https://formspree.io** (o Google Forms).
2. Copia tu endpoint (algo como `https://formspree.io/f/xxxxxx`).
3. Avísame y conecto el formulario para que cada cotización llegue a `halcoryservicios@gmail.com` y rebote a la página `gracias.html`.

## 3. Google Analytics + Meta Pixel (medir y hacer anuncios)
En `index.html`, al final, hay un bloque comentado `ANALYTICS`.
- **GA4:** crea una propiedad en https://analytics.google.com, copia tu ID `G-XXXXXXXXXX` y reemplázalo; quita los `<!-- -->`.
- **Meta Pixel:** en https://business.facebook.com crea el píxel, copia el ID numérico y reemplázalo; quita los `<!-- -->`.

## 4. Reseñas de Google
- Crea/optimiza tu ficha de **Google Business Profile** (Google Maps).
- Pide reseñas a tus clientes reales. Cuando tengas varias, me pasas el enlace y las integro en la sección de testimonios con su rating real.

## 5. Fotos reales
- Sigue la **"Guía de Fotos Halcory.html"** (en la raíz del proyecto).
- Envíame las fotos y reemplazo todos los espacios marcados como "FOTO" en la web, posts y presentaciones.

## 6. SEO (ya incluido)
- `sitemap.xml` y `robots.txt` ya están listos. Cuando publiques, registra el sitio en **Google Search Console** y sube el sitemap (`https://www.halcory.com/sitemap.xml`).
- Cada página ya tiene título, descripción, datos estructurados (Schema.org) e imagen para compartir (Open Graph).

## 7. Legal
- `privacidad.html` (Ley 1581) y `terminos.html` son plantillas base. Recomiendo una revisión rápida de un asesor jurídico antes de publicar.

---
¿Dudas con algún paso? Escríbeme y lo hacemos juntos.
