# Gourbar — Sitio web oficial

> Cocina gourmet con alma familiar · Asunción, Paraguay

Sitio one-page construido con **Next.js 15 (App Router) + TypeScript + Tailwind CSS + Framer Motion + Lucide React**, exportado como sitio estático (carpeta `out/`). Listo para Vercel, Netlify o cualquier hosting.

## ✨ Funcionalidades

### Novedades v1.2
- **Logo oficial** (sin fondo) en encabezado, menú lateral y pie; ícono con la llama del logo; naranja de marca `#FC7800` en toda la paleta.
- **Portada cinematográfica**: 5 escenas a pantalla completa (banner de marca, terraza, Hamburguesa GourBar, Paraguayita, pizza mitad y mitad) que avanzan solas, se pausan al pasar el mouse, se deslizan con el dedo y se manejan con las flechas. Accesos en arco al pie.
- **Menú lateral** con botón redondo: secciones, reservar, pedir por WhatsApp o PedidosYa, redes y horarios.
- **Carta estilo vidriera**: platos recortados sin fondo, nombre grande centrado, pestañas con subrayado.
- **PedidosYa** vinculado (`site.pedidosYa`) en carta, pedido, menú lateral, portada, ubicación y pie.

### Experiencia inmersiva (v1.1)
- **Estética de brasa**: fondo pizarra, brasas animadas en canvas, humo y tipografía de cartel.
- **La cocina**: escenario con productos que giran, aceleran y cambian sobre fondo de humo y brasas que cambian plato, título y dato al hacer scroll. Índice clickeable por capítulo.
- **Recorrido horizontal** de platos firma (escritorio: se mueve con el scroll; móvil: deslizar).
- **Navegación fácil**: barra de progreso, puntos laterales por sección, menú con sección activa, barra inferior fija en móvil y pestañas del menú fijas.
- **4 sistemas tipográficos** comparables en vivo con el botón “Tipografía” (ver abajo).
- Respeta “reducir movimiento”: sin animaciones pesadas para quien lo tenga activado.

- **Carta oficial** (publicada en febrero de 2024): 34 platos en 8 categorías + “Vistos en redes”. Publicada **sin precios** por pedido del restaurante: cada plato muestra “Consultá precio”. Si se cargan precios en `menu.ts` (`price: 85000`), el sitio los muestra en Guaraníes y el pedido calcula subtotales automáticamente.
- **Pedido → WhatsApp**: carrito persistente, delivery o retiro, forma de pago y notas. Arma el mensaje y abre WhatsApp Business; el restaurante confirma total y envío por chat.
- **Reserva de mesa → WhatsApp**: fecha, horarios disponibles según el día (lunes cerrado), cantidad de personas, ocasión y comentarios.
- **Feed estilo Instagram** con lightbox y enlaces directos a `@gourbar`.
- **SEO**: metadatos OpenGraph/Twitter, Schema.org `Restaurant` con menú, horarios y precios, `sitemap.xml` y `robots.txt` automáticos.
- **Mobile-first**, barra de acciones fija en celulares, animaciones que respetan "reducir movimiento".
- Tipografías **Playfair Display + Plus Jakarta Sans** autoalojadas (sin depender de Google Fonts).

## 📁 Estructura

```
gourbar/
├── public/
│   ├── images/              # Fotos de platos en WebP (fondo mesa + recortes sin fondo)
│   ├── icon.svg             # Favicon
│   └── og-image.jpg         # Imagen para compartir en redes (1200×630)
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Metadatos SEO, fuentes, Schema.org, providers
│   │   ├── page.tsx         # Página principal
│   │   ├── globals.css      # Estilos base y componentes Tailwind
│   │   ├── not-found.tsx    # Página 404
│   │   ├── sitemap.ts       # /sitemap.xml
│   │   └── robots.ts        # /robots.txt
│   ├── components/
│   │   ├── providers/AppProvider.tsx   # Estado del carrito y modales
│   │   ├── Navbar.tsx · ScrollProgress.tsx · Hero.tsx · Marquee.tsx
│   │   ├── Ritual.tsx (scrollytelling) · Signature.tsx (scroll horizontal)
│   │   ├── Embers.tsx (brasas + humo) · TypePicker.tsx (selector tipográfico)
│   │   ├── MenuSection.tsx · MenuCard.tsx
│   │   ├── Experience.tsx · InstagramFeed.tsx · Location.tsx · Footer.tsx
│   │   ├── CartDrawer.tsx · ReservationModal.tsx · FloatingActions.tsx
│   │   └── Logo.tsx · Reveal.tsx · SchemaOrg.tsx
│   └── lib/
│       ├── site.ts          # ⚙️ Teléfono, dirección, horarios, redes, dominio
│       ├── menu.ts          # 🍔 Platos, precios y categorías
│       ├── instagram.ts     # 📸 Posts destacados del feed
│       ├── typography.ts    # 🔤 Las 4 opciones tipográficas
│       ├── sections.ts      # Secciones del recorrido (navegación)
│       ├── useActiveSection.ts
│       ├── whatsapp.ts      # Constructor de enlaces wa.me
│       └── format.ts        # Formato de Guaraníes y fechas
├── next.config.mjs · tailwind.config.ts · tsconfig.json · netlify.toml
└── package.json
```

## ⚙️ Antes de publicar (5 minutos)

Editá **`src/lib/site.ts`**:

| Campo | Qué poner |
|---|---|
| `url` | Dominio final, ej. `https://www.gourbar.com` |
| `whatsapp` | Número de WhatsApp Business **sin +, espacios ni guiones**: `595981123456` |
| `whatsappDisplay` / `phone` / `email` | Datos de contacto visibles |
| `instagram` / `facebook` | Enlaces oficiales |
| `address`, `geo`, `mapsUrl`, `mapsEmbed` | Dirección real y mapa |
| `hours` | Horarios (si cambian, ajustá también `slotsFor()` en `ReservationModal.tsx`) |
| `deliveryNote` | Texto de delivery/retiro que se muestra en la carta y el pedido |

Después:
- **Precios y platos** → `src/lib/menu.ts`
- **Posts de Instagram** → `src/lib/instagram.ts` (reemplazá cada `href` por el link del post)
- **Fotos** → reemplazá los archivos en `public/images/` manteniendo el nombre, o agregá nuevos y referencialos en `menu.ts`.

## 🔤 Tipografía: elegir y fijar

| Opción | Titulares | Acentos | Texto |
|---|---|---|---|
| `brasa` | Oswald | Playfair Display | Plus Jakarta Sans |
| `fogon` | Anton | Fraunces | Manrope |
| `ahumado` | Big Shoulders Display | Instrument Serif | DM Sans |
| `sobremesa` | Bricolage Grotesque | Cormorant Garamond | Outfit |

- Para mostrarle opciones al cliente: `https://tu-sitio/?tipo=ahumado` (el botón “Copiar enlace” lo arma solo).
- Para fijar la elegida: en `src/lib/site.ts` poné `defaultType: "ahumado"` y `showTypePicker: false`.
- Los ajustes finos (peso, interletrado, interlineado) están en `src/app/globals.css`, bloque `[data-type="..."]`.

## 💻 Desarrollo local

Requiere Node.js 18.18 o superior.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # genera la carpeta /out (sitio estático)
npm start          # sirve /out localmente
```

## 🚀 Publicar en 1 clic

### 1. Subir a GitHub

```bash
git init
git add .
git commit -m "Sitio Gourbar v1.0"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/gourbar-web.git
git push -u origin main
```

### 2a. Vercel (recomendado)

1. Entrá a [vercel.com/new](https://vercel.com/new) e importá el repositorio.
2. Vercel detecta Next.js automáticamente. **No hace falta cambiar nada** → *Deploy*.
3. En *Settings → Domains* conectá `www.gourbar.com`.

### 2b. Netlify

1. [app.netlify.com/start](https://app.netlify.com/start) → importá el repositorio.
2. El archivo `netlify.toml` ya define `npm run build` y la carpeta `out`. → *Deploy*.

### 2c. Cloudflare Pages

1. Cloudflare → **Workers & Pages → Create → Pages → Connect to Git** y elegí el repo.
2. Configuración de build:
   - **Framework preset:** `Next.js (Static HTML Export)` (no el "Next.js" común)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Variable de entorno:** `NODE_VERSION = 20` (el archivo `.node-version` ya lo indica)
3. *Save and Deploy*. Luego, en *Custom domains*, conectá el dominio.

### 2d. Hosting tradicional (cPanel, etc.)

Ejecutá `npm run build` y subí **el contenido de la carpeta `out/`** a `public_html`.

## ✅ Checklist de QA

- [x] Build de producción sin errores ni advertencias de tipos.
- [x] Todas las imágenes referenciadas existen en `public/images/`.
- [x] Mensajes de pedido y reserva probados (formato y codificación para WhatsApp).
- [x] Responsive revisado en 390 px (móvil) y 1440 px (escritorio).
- [x] Tipografía elegida: Brasa (selector oculto).
- [ ] Contrastar fotos referenciales (recreadas con IA) con los platos reales.
- [ ] Cargar la dirección exacta (`address.street`) y las coordenadas reales de Villa Elisa.
- [x] WhatsApp real cargado (+595 983 574 477).
- [ ] Reemplazar número de WhatsApp, dirección y dominio reales en `site.ts`.
- [ ] Reemplazar enlaces de posts de Instagram reales en `instagram.ts`.
- [ ] Validar datos estructurados en [Rich Results Test](https://search.google.com/test/rich-results) tras publicar.

---

Sitio creado por VDNconsulting by Cesar Notario · v1.0
