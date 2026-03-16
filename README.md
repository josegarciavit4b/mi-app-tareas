# Mi App de Tareas

App web con Next.js 14, Supabase, Vercel y CI/CD con GitHub Actions.

## Tech Stack

- **Frontend/Backend**: Next.js 14 (App Router)
- **Base de datos**: Supabase (PostgreSQL)
- **Despliegue**: Vercel
- **CI/CD**: GitHub Actions

## Primeros Pasos

### 1. Clonar el repositorio

```bash
git clone <tu-repo-url>
cd mi-app-tareas
```

### 2. Crear proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com) y crea una cuenta
2. Crea un nuevo proyecto
3. En el SQL Editor, ejecuta el contenido de `supabase/schema.sql`
4. Ve a Project Settings > API y copia:
   - Project URL
   - `service_role` key (para admin) o `anon` key pública

### 3. Configurar variables de entorno

Copia el archivo `.env.example` a `.env.local`:

```bash
cp .env.example .env.local
```

Edita `.env.local` con tus credenciales de Supabase:

```
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_anon_key
```

### 4. Instalar dependencias

```bash
npm install
```

### 5. Ejecutar en desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## Despliegue a Vercel

### Opción 1: Deploy automático (recomendado)

1. Crea una cuenta en [Vercel](https://vercel.com)
2. Importa tu repositorio de GitHub
3. Vercel detectará automáticamente Next.js
4. Agrega las variables de entorno:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Click en Deploy

### Opción 2: Vercel CLI

```bash
npm i -g vercel
vercel
```

## GitHub Actions (CI/CD)

El workflow está configurado en `.github/workflows/ci.yml` y ejecuta:

- Install dependencies
- Lint (Next.js Lint)
- Build (Next.js Build)

### Configurar secrets en GitHub

1. Ve a tu repositorio en GitHub
2. Settings > Secrets and variables > Actions
3. Agrega los secrets:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Estructura del proyecto

```
├── src/
│   ├── app/              # Páginas Next.js
│   │   ├── login/        # Página de login
│   │   └── dashboard/    # Dashboard con tareas
│   ├── actions/         # Server Actions
│   ├── lib/             # Cliente Supabase
│   └── middleware.ts    # Middleware de auth
├── supabase/
│   └── schema.sql       # Schema de la BBDD
└── .github/
    └── workflows/       # CI/CD pipeline
```
