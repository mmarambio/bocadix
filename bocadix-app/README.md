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

El workflow [`../.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) construye el sitio estático
desde `bocadix-app` y lo publica cuando hay un push a `main` (o al ejecutarlo manualmente desde **Actions**).
Para habilitar el despliegue:

1. En el repositorio, abrí **Settings → Pages** y elegí **GitHub Actions** como **Build and deployment → Source**.
2. Subí o mergeá estos cambios a `main`; cada push posterior desplegará el sitio automáticamente.
3. En **Settings → Pages**, verificá que no haya un dominio personalizado configurado.

El sitio queda en `https://mmarambio.github.io/bocadix/`. El workflow configura `EXPO_BASE_URL` como
`/bocadix` para servir correctamente los recursos y rutas bajo la ruta del repositorio. No se requieren cambios de DNS.

## Pendientes de contenido

Los textos marcados como `[PRECIO]`, `[CANTIDAD]`, `[DIRECCIÓN]`, `[HORARIOS]`, `[NÚMERO]`,
`[A DEFINIR]` y `[EMAIL DE FRANQUICIAS]` esperan los datos reales.

El formulario de franquicias es solo visual: muestra el mensaje de gracias pero todavía no envía
los datos a ningún lado. Para recibirlos hay que conectarlo a un servicio (por ejemplo Formspree,
un Google Form o un backend propio).
