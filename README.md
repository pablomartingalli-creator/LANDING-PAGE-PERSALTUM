# Persaltum – Embudo, Pagos y Automatizaciones (Deploy-ready)

Este paquete incluye:
- **index.html**: landing lista con carrito, Stripe y botón alternativo Hotmart
- **/api/create-checkout-session.js**: función serverless para Vercel (Stripe)
- **gracias.html**: página de confirmación
- **/emails**: 7 emails de nurturing
- **/whatsapp**: 3 templates aprobables en WABA
- **/assets**: logo y estilos
- **.env.example**: variables necesarias

## 1) Deploy en Vercel
1. Importá este repo (o subí el ZIP).
2. Agregá variables de entorno en **Vercel → Settings → Environment Variables**:
   - STRIPE_SECRET_KEY
   - PRICE_STARTER_ID, PRICE_PRO_ID, PRICE_PREMIUM_ID
   - PRICE_ADDON_LIBRO_ID, PRICE_ADDON_PLANTILLAS_ID, PRICE_ADDON_IA_ID
   - PUBLIC_URL (ej: https://persaltum.vercel.app)

## 2) Stripe
- Creá 6 **Prices** (3 planes + 3 add-ons). Copiá los IDs a las env vars.
- (Opcional) Impuestos automáticos según país.
- Probá con **Stripe test mode** primero.

## 3) Hotmart
- Reemplazá en `index.html` el mapa `HOTMART_MAP` con tus URLs de checkout:
  - starter → https://pay.hotmart.com/...
  - pro → https://pay.hotmart.com/...
  - premium → https://pay.hotmart.com/...

## 4) Automatización Email
- Recomendado: **ActiveCampaign** o **Brevo**.
- Conectá la **página de gracias** como evento de conversión.
- Cargá **/emails** como secuencia de 7 días.
- Etiquetas recomendadas: `lead`, `cliente_starter`, `cliente_pro`, `cliente_premium`, `upsell`.

## 5) WhatsApp (WABA)
- Proveedor sugerido: **Wati** o **Zenvia**.
- Creá plantillas copiando los `.txt` de **/whatsapp**.
- Dispará `welcome` al completar pago (Stripe webhook → Zapier/Wati).
- Dispará `cart_reminder` al abandono (píxel + evento custom).

## 6) Píxel y tracking
- Reemplazá `G-XXXXXXX` por tu **GA4**.
- (Opcional) Agregá Meta Pixel vía GTM.
- UTM en botones clave.

## 7) VSL
- Cambiá el **iframe** por tu video definitivo si querés.

## 8) Personalización marca
- Colores en `/assets/styles.css`.
- Logo SVG en `/assets/logo.svg`.

---

### Flujo resumido
Landing → Selección plan + add-ons → Pago (Stripe o Hotmart) → Gracias → Email / WhatsApp → Upsell → Comunidad/curso.

Éxitos con el lanzamiento 🧡
