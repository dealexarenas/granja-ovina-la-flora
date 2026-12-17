# Granja Ovina La Flora

Aplicación web construida con **React + Vite + Tailwind CSS + Lucide React + Supabase**, diseñada para despliegue directo en **Vercel** con carga híbrida inteligente y **Modo Administrador** en `/admin`.

## Estructura principal

- `src/lib/supabase.js`: Cliente de Supabase configurado mediante `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.
- `src/lib/granjaApi.js` y `src/context/GranjaContext.jsx`: Carga híbrida desde las tablas `config_granja` e `items_granja`, usando `src/data/granjaData.js` como respaldo automático si las tablas están vacías o no hay red.
- `src/components/admin/`: Panel protegido en `/admin` (`supabase.auth.signInWithPassword`) con gestión de **Datos Generales**, **Catálogo, Productos, Naturaleza y Escuela**, y subida directa de fotografías al bucket público `granja-media`.
- `supabase/schema.sql`: Script SQL completo para crear las tablas `config_granja`, `items_granja`, políticas RLS y el bucket `granja-media`.

## Configuración rápida de Supabase

1. Ejecuta el contenido de `supabase/schema.sql` en el **SQL Editor** de tu proyecto en Supabase.
2. En Supabase **Authentication → Users**, crea el usuario administrador (correo y contraseña).
3. Copia tus credenciales reales en `.env.local` (y en las **Environment Variables** de Vercel):
   ```env
   VITE_SUPABASE_URL=https://tu-proyecto-id.supabase.co
   VITE_SUPABASE_ANON_KEY=tu-supabase-anon-public-key-aqui
   ```
4. Inicia el proyecto y entra a `/admin` (o haz clic en el enlace discreto **Admin** al final del pie de página).

## Comandos locales

```bash
npm install
npm run dev
npm run build
npm run preview
```
