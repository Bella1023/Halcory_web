# Halcory — Paquete de Handoff para Desarrollador

Documento técnico para conectar el backend, el formulario y la pasarela de pago.
La plataforma actual es **100% estática** (HTML + CSS + JS vanilla, sin build, sin dependencias de npm). Todo funciona abriendo `index.html`. Este documento explica los **puntos de integración** para volverla transaccional.

---

## 1. Stack y estructura

- **Frontend:** HTML5 + CSS (un solo `styles.css` con design tokens en `:root`) + JavaScript vanilla (`app.js`). Íconos vía Lucide (CDN). Fuentes Google (Sora, Hanken Grotesk, Newsreader).
- **Sin framework ni bundler.** No hay paso de compilación. Se despliega como sitio estático.

```
Halcory Web/
├── index.html                  # Home (todas las secciones)
├── styles.css                  # Estilos + tokens (:root)
├── app.js                      # Modal cotización, menú, FAQ, contadores
├── robots.txt · sitemap.xml    # SEO
├── nosotros.html · consejos.html · consejos-*.html
├── agendar.html                # Calendario (JS inline al final del archivo)
├── portal.html                 # Portal cliente (JS inline: tabs)
├── pago.html                   # Checkout (JS inline: selección + pago)
├── gracias.html                # Página post-envío (redirección objetivo del form)
├── privacidad.html · terminos.html
├── servicios/*.html            # 10 páginas de servicio
└── assets/                     # logo, favicon, og-image, /ig (10 imágenes)
```

> Recomendación de despliegue: **Netlify, Vercel o Cloudflare Pages** (estático). Si se agrega backend, separar API en su propio servicio y consumirla con `fetch`.

---

## 2. Punto de integración A — Formulario de cotización / empleo

**Dónde:** `app.js`, función `submitQuote()` (~línea 175). Hoy arma un mensaje y abre WhatsApp con `https://wa.me/573105438348?text=...`. El objeto `data` contiene todos los campos capturados.

**Objeto `data` disponible al enviar:**
- Cotización: `servicio`, `frecuencia`, `zona`, `detalle`, `nombre`, `tel`, `mail`
- Empleo (`mode === 'job'`): `nombre`, `tel`, `cargo`, `mail`, `detalle`

**Opción rápida (sin backend) — Formspree/Getform:**
```js
// dentro de submitQuote(), antes o además del WhatsApp:
fetch('https://formspree.io/f/XXXXXXXX', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
  body: JSON.stringify(data)
}).then(() => { /* opcional: window.location = 'gracias.html'; */ });
```

**Opción con backend propio:** exponer `POST /api/leads` que reciba ese JSON, lo guarde (DB/Sheets) y dispare correo/notificación. Mantener el fallback a WhatsApp como respaldo.

**CTA "Agendar" (`agendar.html`):** al confirmar fecha+hora se construye un enlace WhatsApp. El objeto relevante son las variables `selDay` (Date) y `selSlot` (string). Para persistir reservas, enviar `POST /api/bookings { date, slot, ... }` antes de redirigir.

---

## 3. Punto de integración B — Pasarela de pago (`pago.html`)

**Estado actual:** UI completa con 3 métodos (PSE, Tarjeta, Nequi) y simulación. El botón `#payBtn` hace un `setTimeout` y muestra `#paySuccess`. **No procesa cobros reales.**

**Dónde conectar:** el handler de `#payBtn.onclick` (script inline al final de `pago.html`). Reemplazar el `setTimeout` por la llamada a la pasarela.

**Pasarelas recomendadas en Colombia** (soportan PSE, tarjeta y Nequi):
- **Wompi** (de Bancolombia) — `https://docs.wompi.co`
- **PayU Latam** — `https://developers.payulatam.com`
- **Mercado Pago** — `https://www.mercadopago.com.co/developers`

**Flujo recomendado (Wompi, ejemplo):**
1. Backend crea la transacción y entrega `reference` + `signature` (firma de integridad — nunca exponer la llave privada en el frontend).
2. Frontend abre el Widget/Checkout de Wompi con `publicKey`, `amount-in-cents` (1500000 = $150.000), `currency: COP`, `reference`.
3. Wompi redirige a `redirect-url` (p. ej. `pago.html?id=...`) o notifica por **webhook** a `POST /api/payments/webhook`.
4. Backend valida el evento y marca la factura como pagada; el frontend muestra `#paySuccess`.

```js
// Reemplazo del simulado en pago.html:
btn.onclick = async () => {
  const res = await fetch('/api/payments', { method:'POST', body: JSON.stringify({ invoiceId, method }) });
  const { checkoutUrl } = await res.json();
  window.location = checkoutUrl;            // pasarela hospedada
};
```

**Monto y datos del pedido** están hardcodeados en el resumen (`.co-summary`): `$150.000`, "Aseo para el hogar 7.5 h", fecha. Estos deben venir de la factura/booking real (query param o API).

---

## 4. Punto de integración C — Portal de cliente (`portal.html`)

**Estado actual:** datos de demostración (cliente "María Gómez", historial, métodos de pago) embebidos en el HTML. Las pestañas funcionan con JS inline.

**Para hacerlo real se necesita:**
- **Autenticación:** login con correo/OTP o un proveedor (Auth0, Firebase Auth, Supabase). Proteger `portal.html` tras sesión.
- **API de datos del cliente:**
  - `GET /api/me` → perfil
  - `GET /api/bookings?status=upcoming|history` → próximo servicio + historial
  - `GET /api/payment-methods` → métodos guardados
  - `POST /api/bookings/:id/repeat` → repetir servicio (hoy el botón `[data-repeat]` redirige a `agendar.html`)
  - `PUT /api/me` → guardar perfil
- Renderizar esos datos en lugar de los valores estáticos. La estructura HTML (tablas, tarjetas) ya está lista para poblarse.

---

## 5. Tokens de diseño (para mantener consistencia)

Definidos en `styles.css` `:root`. Reutilizar siempre estas variables:
- Marca: `--orange #EC7A2C`, `--gold #F6B53C`, gradiente `--amber-grad`
- Neutros: `--bg #FAF7F1`, `--ink #20190F`, `--espresso #271D12`, `--muted #6E6354`, `--line #EAE1D2`
- Tipografía: `--f-display: Sora`, `--f-body: Hanken Grotesk`, `--f-serif: Newsreader`
- Radios/sombras: `--r`, `--r-lg`, `--r-xl`, `--sh-sm/md/lg`, `--sh-amber`
- Datos de negocio: WhatsApp `573105438348`, NIT `901452483-1`, correo `halcoryservicios@gmail.com`

---

## 6. Analítica y SEO (ya preparados)

- **GA4 / Meta Pixel:** bloques comentados al final de `index.html`. Reemplazar IDs y descomentar. Replicar en las demás páginas o centralizar con Google Tag Manager.
- **Eventos recomendados a trackear:** `generate_lead` (envío cotización), `schedule` (agendar), `begin_checkout` y `purchase` (pago), `contact` (clic WhatsApp).
- **SEO:** `sitemap.xml` y `robots.txt` listos. `portal.html`, `pago.html`, `gracias.html` y las legales llevan `noindex`. Cada página tiene `<title>`, `meta description`, canonical, Open Graph y JSON-LD (Schema.org `ProfessionalService`, `Service`, `FAQPage`, `Article`). Registrar el dominio en **Google Search Console** y subir el sitemap.

---

## 7. Checklist de puesta en producción

- [ ] Dominio `halcory.com` + certificado SSL (automático en Netlify/Vercel).
- [ ] Conectar formulario (Formspree o `POST /api/leads`) → correo a halcoryservicios@gmail.com.
- [ ] Integrar pasarela (Wompi/PayU) con backend + webhook de confirmación.
- [ ] Autenticación y API del portal de cliente.
- [ ] Reemplazar imágenes placeholder (`data-label="FOTO..."` y `.ph`) por fotos reales (ver "Guía de Fotos Halcory.html").
- [ ] IDs reales de GA4 y Meta Pixel.
- [ ] Conectar reseñas reales de Google (sección testimonios).
- [ ] Revisión jurídica de `privacidad.html` y `terminos.html` (Ley 1581).
- [ ] Probar responsive en dispositivos reales y accesibilidad (contraste, foco, alt).

---

## 8. Notas

- Todo el JS es progresivo y defensivo (usa guards `if (el)`), así que las páginas no fallan si falta una sección.
- No hay estado global ni framework: cada página es autónoma. Al introducir un framework (React/Vue/Next), portar primero los tokens de `styles.css`.
- Los placeholders de imagen son `<div class="ph" data-label="...">`. Para reemplazar por foto: cambiar por `<img>` o `background-image`, conservando el `aspect-ratio` del contenedor.

**Contacto del proyecto:** Halcory Servicios Especializados S.A.S · NIT 901452483-1 · halcoryservicios@gmail.com · 310 543 8348.
