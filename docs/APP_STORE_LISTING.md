# Shopify App Store Listing — CartGoal: Shipping & Upsell

Guía lista para copiar y pegar en **Shopify Partners → Apps → `cart-goal-upsell` → Distribution → Shopify App Store**.

---

## 1. Análisis de competencia y estrategia de precio

| App competidora | Plan gratis | Planes de pago | Límites / Modelo |
| --- | --- | --- | --- |
| **Hextom: Free Shipping Bar** | Básico (sin upsell) | $9.99 / mes | Funciones avanzadas en pago |
| **Essential Free Shipping Upsell** | 1,000 vistas/mes | $9.99 – $29.99 / mes | Escalado por límite de vistas |
| **Free Shipping Bar Cart Upsell** | 5,000 vistas / 10 pedidos | $9.99 – $49.99 / mes | Escalado por vistas y pedidos |
| **UpCart – Cart Drawer & Upsell** | No (14 días trial) | $29.99 – $54.99 / mes | Escalado por volumen de pedidos |
| **BlueCart – Upsell Progress Bar** | No (7 días trial) | $4.00 / mes | Tarifa plana ilimitada |

### Precio recomendado de lanzamiento: **$4.99 USD / mes (7 días de prueba gratis)**
- **Por qué funciona para empezar**:
  - Es **50 % más económico** que los planes de pago de Hextom y Essential ($9.99/mes) y **6x más barato** que UpCart ($29.99/mes).
  - **Tarifa plana sin límites** de vistas ni pedidos (un argumento comercial muy fuerte frente a apps que penalizan al comerciante cuando vende más).
  - Facilita conseguir las primeras **10–20 reseñas de 5 estrellas** rápido; cuando ya tengas prueba social, podrás subir el precio a $7.99–$9.99/mes para nuevos clientes manteniendo el precio original a los primeros.
- Ya quedó sincronizado en `app/shopify.server.js` y `app/routes/app._index.jsx`:
  - **Plan name**: `Pro Plan`
  - **Price**: `$4.99 USD` every 30 days
  - **Free trial**: `7 days`

---

## 2. Campos del Listing (Inglés — idioma principal en Shopify App Store)

> Shopify exige que el **App Name** tenga máximo **30 caracteres** y comience con un nombre de marca propio, y que el **Subtitle** tenga máximo **62 caracteres**, sin precios, números ni relleno de palabras clave.

### App Name (27 / 30 caracteres)
```text
CartGoal: Shipping & Upsell
```
*(Alternativa exacta de 30 caracteres: `CartGoal: Free Shipping Upsell`)*

### App Card Subtitle / Tagline (58 / 62 caracteres)
```text
Boost AOV with a free shipping bar and cart drawer upsells
```

### App Introduction (97 / 100 caracteres)
```text
Turn cart drawers into AOV boosters with a lightweight free shipping progress bar and fast upsells.
```

### App Details / Description
```text
Motivate shoppers to add just one more item before checkout with a clean, ultra-lightweight Free Shipping Progress Bar and 1-Click Upsell widget built natively for Shopify Online Store 2.0.

Unlike bulky cart apps that slow down your storefront or rewrite your theme files, CartGoal runs as a pure Theme App Extension (<6 KB gzipped) with zero external frameworks. Enable it in one click from your Theme Editor and watch it automatically sync with your existing Cart Drawer.

How it helps your store grow:
• Dynamic Free Shipping Goal Bar — Updates live as shoppers add or adjust quantities in your Cart Drawer or Cart Page, showing the exact amount remaining in your store's currency.
• Native 1-Click Upsells — Recommend up to 2 impulse products directly inside the cart. Shoppers add them in a single click without leaving the drawer.
• Smart Auto-Hide Logic — Automatically hides upsell products that are out of stock or already in the cart, and hides the upsell block once the shipping goal is reached.
• Theme-Safe Design — Scoped CSS and full color customization (bar background, fill color, text, and button) match your brand without conflicting with your theme.
• Built for Speed & Privacy — Zero theme code edits, async non-blocking loading for strong Core Web Vitals, and zero shopper personal data stored.
```

### Key Benefits / Feature List (5 bullets para la ficha)
1. **Live Free Shipping Progress Bar** — Automatically calculates remaining spend in real time with multi-currency support.
2. **1-Click Cart Drawer Upsells** — Display up to 2 curated add-on products shoppers can add without leaving the cart.
3. **Smart Inventory & Cart Sync** — Auto-hides out-of-stock items or products already added, syncing with AJAX cart updates.
4. **1-Click Theme Editor Setup** — Works on Dawn and OS 2.0 themes via App Embed with zero code changes to your theme.
5. **Ultra-Lightweight & Private** — Under 6 KB gzipped, async loaded to protect store speed, storing zero customer PII.

### Categorías y palabras clave sugeridas
- **Primary category**: `Upsell and cross-sell` (o `Cart customization`)
- **Secondary category**: `Shipping` / `Conversion rate optimization`
- **Search terms (máx. 5)**:
  1. `free shipping bar`
  2. `cart drawer upsell`
  3. `shipping progress bar`
  4. `cart upsell`
  5. `increase aov`

---

## 3. Configuración del Plan de Precios en el Listing

- **Pricing model**: `Recurring charge` (Monthly)
- **Plan name**: `Pro Plan`
- **Price**: `$4.99 USD / month`
- **Free trial**: `7-day free trial`
- **Plan features (bullets)**:
  - Unlimited cart views & orders
  - Dynamic free shipping progress bar
  - Up to 2 one-click cart drawer upsells
  - Custom colors, texts & multi-currency support
  - Works on Dawn & OS 2.0 themes with zero code

---

## 4. Política de Privacidad (URL lista)

Se creó la ruta pública sin autenticación en `app/routes/privacy.jsx`.
Cuando despliegues tu backend en producción (Render, Fly.io, Railway, etc.), pega esta URL en el campo **Privacy policy URL** del Listing:

```text
https://cart-goal-upsell.onrender.com/privacy
```

> **Importante**: Reemplaza `support@your-domain.com` en `app/routes/privacy.jsx` por tu correo real de soporte antes de desplegar.

---

## 5. Guion de Vídeo / GIF de 45 segundos (Antes y Después)

Graba en **1600×900 px** (16:9), sin barras de marcadores del navegador y en una tienda de prueba limpia con tema Dawn:

| Tiempo | Escena | Texto breve en pantalla |
| --- | --- | --- |
| **0:00 – 0:08** | **El "Antes"**: Abre un Cart Drawer estándar vacío o con 1 producto de $30 sin barra ni sugerencias. | *"Standard cart drawers leave AOV on the table"* |
| **0:08 – 0:16** | **Activación en 1 clic**: Haz clic en **Activar en el editor de temas** → activa el interruptor **Free Shipping Embed**, elige meta `$50` y 2 productos baratos → clic en **Guardar**. | *"1-click setup in Shopify Theme Editor — zero code"* |
| **0:16 – 0:26** | **El "Después"**: Agrega un producto de $30 en la tienda → el Cart Drawer abre mostrando la barra al 60% (`Te faltan $20.00 para envío gratis`) y los 2 upsells debajo. | *"Live free shipping progress bar + 1-click upsells"* |
| **0:26 – 0:36** | **Upsell de 1 clic en acción**: Haz clic en **Agregar** en un upsell de $22 → spinner rápido → el producto aparece en el carrito → la barra sube suavemente al **100%** y cambia a `¡Felicidades! Tienes envío gratis`. | *"Instant 1-click add — boosts AOV automatically"* |
| **0:36 – 0:45** | **Personalización rápida**: Cambia el color de la barra/botón en el editor para mostrar cómo se adapta a cualquier marca. | *"Ultra-lightweight (<6 KB). Try free for 7 days."* |

---

## 6. Capturas de pantalla recomendadas (1600 × 900 px)

> Regla de Shopify: **sin ventanas de navegador, sin escritorio visible, sin precios ni reseñas en la imagen**.

1. **Feature Media / Captura 1 (Hero)**: Vista limpia del Cart Drawer abierto con la barra de progreso al ~65% y las 2 tarjetas de upsell con el botón "Agregar".
2. **Captura 2 (Meta alcanzada)**: El mismo Cart Drawer tras el clic en el upsell, mostrando la barra al 100% con el mensaje de envío gratis logrado.
3. **Captura 3 (Personalización sin código)**: Panel lateral del Shopify Theme Editor mostrando los controles de meta, textos, selector de productos y colores junto a la vista previa en vivo.
4. **Captura 4 (Móvil)**: Vista móvil del Cart Drawer demostrando el diseño compacto y responsivo.
5. **Icono de la app (`1200 × 1200 px`, PNG/JPG sin texto ni transparencias)**: Símbolo limpio de carrito + barra de progreso/flecha ascendente sobre fondo sólido (ej. `#111827` con acento verde `#10B981`).

---

## 7. Checklist antes de pulsar "Submit for review"

- [ ] Completar registro de desarrollador en Shopify App Store ($19 pago único) y seleccionar **Public distribution**.
- [ ] Reemplazar `support@your-domain.com` en `app/routes/privacy.jsx` por tu email real.
- [ ] Alojar el backend Node/React Router en producción con HTTPS y `NODE_ENV=production` (para cobros reales, `isTest: false`).
- [ ] Ejecutar `npm run deploy` con `application_url` apuntando a tu dominio de producción.
- [ ] Probar el flujo completo en una tienda limpia: instalación → aprobación del **Pro Plan** ($4.99/mes, 7 días gratis) → botón **Activar en el editor de temas** → prueba en Cart Drawer → desinstalación.
