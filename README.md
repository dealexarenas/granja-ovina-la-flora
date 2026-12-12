# Granja Ovina La Flora

Aplicación web 100% frontend estática construida con **React + Vite + Tailwind CSS + Lucide React**, diseñada para despliegue directo en **Vercel**.

## Estructura principal

- `src/data/granjaData.js`: Archivo centralizado con todos los textos, número de WhatsApp, redes sociales, fichas de animales y productos, hospedaje, galería de biodiversidad y cápsulas educativas.
- `src/components/`: Componentes modulares por sección (`Navbar`, `HeroSection`, `AdminSection`, `CatalogSection`, `LodgingSection`, `BiodiversitySection`, `FieldSchoolSection`, `Footer` y `SmartImage`).
- `public/imagenes/`: Carpeta recomendada para guardar fotografías reales de la finca y referenciarlas como `"/imagenes/mi-foto.jpg"` dentro de `src/data/granjaData.js`.

## Comandos locales

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Cómo actualizar fotos y videos

1. **Fotos reales**: coloca tus imágenes en `public/imagenes/` y actualiza el campo `fotoUrl` (o `fotoPanoramicaUrl`) en `src/data/granjaData.js`. Si un campo se deja vacío (`""`), la aplicación muestra un marco ilustrado limpio con la etiqueta *"Foto real próximamente"* sin imágenes rotas.
2. **Videos 9:16 (Escuela de Campo)**: pega el enlace `embed` de YouTube Shorts, TikTok o Facebook Reels en `embedUrl` dentro de `escuelaDeCampo.capsulas`.
3. **WhatsApp**: actualiza `identidad.whatsappNumero` en `src/data/granjaData.js` con el número real en formato internacional sin espacios (por ejemplo `573001234567`).
