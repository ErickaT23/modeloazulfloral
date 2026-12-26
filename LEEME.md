# Jardín Zafiro · Two Design

Carpeta completa e independiente: invitación, admin y panel de los novios. Mismo motor que Pasaporte; cambia el diseño (`index.html`, `img/`, `fonts/` y `modelo.js`).

Demo: Elena Fuentes & Gabriel Herrera · sábado 24 de abril de 2027 · San Francisco el Grande y Finca Los Azahares (nombre inventado), Antigua Guatemala.
Evento en Firebase: `elenaygabriel2027`. Clave de los novios con Generar: `eg-2404`. Clave de respaldo del panel: `jardinzafiro-424714`.

## Para cada boda nueva
1. Copia la carpeta y cambia en `firebase-config.js`: `defaultEventId` (único, sin espacios ni acentos) y `pareja`. Pon también una clave de respaldo nueva (su huella SHA-256 va en `firebase-config.js` y en `panel.html`).
2. Cambia las fotos `img/galeria-1.webp` a `galeria-6.webp` (verticales 3:4) con el mismo nombre. Las demás imágenes son del diseño y no se cambian.
3. Publica la carpeta y entra al admin para cambiar nombres, fecha, lugares, textos, invitados y clave de los novios.
4. En `index.html` cambia `og:image` por la dirección completa de `img/og.jpg`, y haz una `og.jpg` con los nombres de la pareja.

La fecha de la portada, la del medallón y la fecha límite salen solas de los datos del admin. Los nombres y las horas de las demás secciones se cambian como textos. Si los nombres de la portada son largos, la letra se achica sola.
La iglesia y la finca en relieve son genéricas: sirven para cualquier lugar.
Las fotos de personas de la demo son ilustrativas, creadas con Higgsfield.

## Momento especial
Los botones de flor (cuenta regresiva, itinerario, galería, deseos y confirmación) se abren y se cierran con el scroll, al bajar y al subir. Al tocar el papel azul nace una flor. Al confirmar que sí, caen pétalos y el sello de cera.

## Direcciones
- Invitado: `https://TU-SITIO/?id=1` · Novios: `/panel?k=CLAVE` · Admin: `/admin?k=CLAVE-DE-TWO-DESIGN`
- Para grabar TikTok: `?video=1` (se abre y baja sola). Pruebas: `#hoy` y `#despues`. Sin sobre: `?preview=1`.

## Apertura
Al tocar el sello corre `img/apertura.mp4` (3.4 s, sin sonido): la solapa se levanta y sale la tarjeta. La primera imagen es `img/sobre.webp` y la última es la portada. El sello y el nombre del invitado van en HTML encima, así que el video sirve para cualquier boda. Si el teléfono no deja correr el video, el sobre se funde con la portada.

## Si cambias el diseño, conserva
`#gateName`, `#gName`, `#gPass`, `#gWord`, `.yn`, `#stTxt`, `#wall`, `#dots`, `#openWish`, `#tl`, `#openBank`, `a.cal` y las secciones de `modelo.js`.
