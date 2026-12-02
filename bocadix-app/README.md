# Bocadix

Sitio institucional de Bocadix, *bocaditos que arman la juntada*.

Está hecho en **React Native con Expo** y **Expo Router**: el mismo código funciona como sitio web
(publicado en GitHub Pages) y como app de iOS y Android.

## Páginas

- **Inicio** (`src/app/index.tsx`): portada, cómo funciona, boxes, juntadas, nosotros, dónde comprar y la invitación a franquicias.
- **Franquicias** (`src/app/franquicias.tsx`): el modelo, qué damos y qué pone el franquiciado, números, pasos, preguntas frecuentes y el formulario de contacto.

## Estructura

```
src/
  app/            rutas (cada archivo es una página)
    _layout.tsx   carga de tipografías y navegación
    index.tsx     Inicio
    franquicias.tsx
  components/
    Dix.tsx       la mascota, en SVG
    ui.tsx        header, botones, tarjetas y secciones
    useSectionScroll.ts  salto a secciones desde el menú
  theme.ts        colores y tipografías de la marca
```

## Correr en tu máquina

```bash
npm install
npm run web        # abre el sitio en el navegador
npm start          # para verlo en el celular con Expo Go (escaneando el QR)
```

## Publicar en GitHub Pages

1. Subí el proyecto a un repositorio de GitHub, en la rama `main`.
2. En el repo, andá a **Settings → Pages** y en **Source** elegí **GitHub Actions**.
3. Cada push a `main` publica el sitio solo. Podés seguir el progreso en la pestaña **Actions**.

El sitio queda en `https://<tu-usuario>.github.io/<nombre-del-repo>/`.

Para usar un dominio propio (por ejemplo `bocadix.com.ar`), configuralo en **Settings → Pages → Custom domain**.
En ese caso, el sitio vive en la raíz del dominio, así que en `.github/workflows/deploy.yml`
cambiá `EXPO_BASE_URL` por un valor vacío (`EXPO_BASE_URL: ""`).

## Pendientes de contenido

Los textos marcados como `[PRECIO]`, `[CANTIDAD]`, `[DIRECCIÓN]`, `[HORARIOS]`, `[NÚMERO]`,
`[A DEFINIR]` y `[EMAIL DE FRANQUICIAS]` esperan los datos reales.

El formulario de franquicias es solo visual: muestra el mensaje de gracias pero todavía no envía
los datos a ningún lado. Para recibirlos hay que conectarlo a un servicio (por ejemplo Formspree,
un Google Form o un backend propio).
