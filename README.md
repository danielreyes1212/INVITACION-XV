# Invitación XV — Ivanna Premium

Proyecto Next.js listo para GitHub y Vercel.

## Personalizar datos

Edita `data/event.ts` para cambiar fecha, hora, salón, ubicación y WhatsApp.

## Cambiar foto

1. Coloca tu foto en `public/images/ivanna.jpg`.
2. En `components/Invitation.tsx`, cambia:

```tsx
src="/images/ivanna.svg"
```

por:

```tsx
src="/images/ivanna.jpg"
```

## Agregar música

Coloca un archivo MP3 en:

`public/music/cancion.mp3`

## Ejecutar localmente

```bash
npm install
npm run dev
```

## Publicar en Vercel

1. Sube todos los archivos a la raíz de tu repositorio de GitHub.
2. En Vercel importa el repositorio.
3. Vercel debe detectar automáticamente `Next.js`.
4. Pulsa `Deploy`.
