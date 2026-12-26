# Next.js Multivendor Marketplace

Marketplace de comercio electrónico **multi-inquilino (multi-vendor / multi-tenant)** con estética **neo-brutalista**, construido desde cero paso a paso con Next.js 15, Payload CMS v3, MongoDB local, tRPC v11 y Stripe Connect en modo test.

> **Estado actual:** Fase 4 (`fase-4-catalogo`) — Catálogo público neo-brutalista.
>
> <!-- Agrega aquí tu captura o GIF en docs/screenshots/home.png cuando gustes -->

---

## Stack tecnológico

| Capa | Tecnología |
| --- | --- |
| Runtime y gestor de paquetes | Node.js 20.9+ y **Bun** (`bun` / `bunx`) |
| Framework y UI | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Shadcn UI |
| Backend, CMS y base de datos | Payload CMS v3 (autoalojado en Next.js) y MongoDB local |
| Datos, estado y validación | tRPC v11, TanStack React Query v5, Zod, SuperJSON, nuqs |
| Pagos | Stripe Checkout y Stripe Connect (modo test, comisión de plataforma del 10%) |
| Almacenamiento de medios | Disco local (`media/`) en desarrollo |
| Control de versiones | Git / GitHub (una rama por fase + Conventional Commits) |
| Despliegue futuro | Vercel Hobby (uso personal / no comercial) |

---

## Requisitos previos

- **Node.js** v20.9+ (probado con v26.x)
- **Bun** (`bun --version`)
- **Git** (`git --version`)
- **MongoDB Community Server** (servicio local en `127.0.0.1:27017`) y **MongoDB Compass** (cliente gráfico)
- **Windows + PowerShell** (los comandos de esta guía están pensados para PowerShell)

---

## Instalación paso a paso

1. Clona el repositorio y entra a la carpeta:
   ```powershell
   git clone https://github.com/Rebus2307/nextjs-multivendor-marketplace.git
   cd nextjs-multivendor-marketplace
   ```

2. Instala las dependencias con **Bun**:
   ```powershell
   bun install
   ```

3. Crea tu archivo de variables de entorno local a partir de la plantilla:
   ```powershell
   Copy-Item .env.example .env.local
   ```

4. Asegúrate de que el servicio local de **MongoDB** esté iniciado (necesario a partir de la Fase 1):
   ```powershell
   Get-Service -Name MongoDB
   ```
   Si está detenido:
   ```powershell
   Start-Service -Name MongoDB
   ```

5. Inicia el servidor de desarrollo:
   ```powershell
   bun dev
   ```
   Abre `http://localhost:3000` en tu navegador.

---

## Variables de entorno

Las variables se definen en `.env.local` (nunca se commitean) y se validan con Zod en `src/env.ts`.

| Variable | Propósito | Ejemplo | ¿Secreta? | Fase |
| --- | --- | --- | --- | --- |
| `NEXT_PUBLIC_APP_URL` | URL base pública de la app | `http://localhost:3000` | No | F0+ |
| `NEXT_PUBLIC_ROOT_DOMAIN` | Dominio raíz para resolver subdominios de tiendas | `localhost:3000` | No | F0+ |
| `DATABASE_URI` | URI de conexión a MongoDB | `mongodb://127.0.0.1:27017/payload-marketplace` | Sí | F1+ |
| `PAYLOAD_SECRET` | Secreto de firma/cifrado para Payload CMS | *(cadena aleatoria larga)* | Sí | F1+ |
| `STRIPE_SECRET_KEY` | Clave secreta de Stripe (modo test) | `sk_test_...` | Sí | F5+ |
| `STRIPE_WEBHOOK_SECRET` | Secreto para verificar webhooks de Stripe | `whsec_...` | Sí | F5+ |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Clave pública de Stripe (modo test) | `pk_test_...` | No | F5+ |
| `STRIPE_PLATFORM_FEE_PERCENT` | Porcentaje de comisión de la plataforma | `10` | No | F5+ |

---

## Cómo probar subdominios en local

*(Activo a partir de la Fase 2.)*

Los navegadores modernos resuelven `*.localhost` automáticamente a `127.0.0.1`:
- `http://tienda-a.localhost:3000`
- `http://tienda-b.localhost:3000`

Si algún navegador o herramienta no resuelve `*.localhost`, puedes editar el archivo `hosts` de Windows (`C:\Windows\System32\drivers\etc\hosts`) ejecutando PowerShell como administrador y agregar:
```text
127.0.0.1 tienda-a.localhost
127.0.0.1 tienda-b.localhost
```

---

## Cómo probar Stripe en modo test

*(Activo a partir de la Fase 5.)*

No se requiere cuenta comercial; se usa exclusivamente el modo test con [Stripe CLI](https://stripe.com/docs/stripe-cli):

```powershell
stripe login
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copia el secreto `whsec_...` que imprime la CLI en `STRIPE_WEBHOOK_SECRET` dentro de `.env.local`.

---

## Estructura del proyecto

```text
nextjs-multivendor-marketplace/
├── public/                 # Recursos estáticos
├── src/
│   ├── app/                # App Router de Next.js 15
│   │   ├── (app)/          # Rutas públicas (layout, page, globals.css)
│   │   └── (payload)/      # Panel /admin y API REST/GraphQL de Payload CMS v3
│   ├── collections/        # Colecciones de Payload (Users, Tenants, Media, Categories, Products)
│   ├── components/
│   │   ├── auth/           # Formularios de login/registro y logout (Client Components)
│   │   ├── catalog/        # Header, Footer, CategoryMenu, Filters, ProductCard/Grid y CatalogView
│   │   ├── trpc/           # Panel de diagnóstico tRPC + nuqs (/trpc-check)
│   │   └── ui/             # Componentes de Shadcn UI (Button, etc.)
│   ├── hooks/
│   │   └── use-catalog-filters.ts # Filtros sincronizados con URL (nuqs)
│   ├── lib/
│   │   ├── auth/           # Schemas Zod, RBAC y helpers de sesión/cookies
│   │   ├── catalog/        # Schemas de filtros, ordenamiento y formato de precios
│   │   ├── tenant/         # Constantes y resolución de subdominios
│   │   └── utils.ts        # Helper cn (clsx + tailwind-merge)
│   ├── trpc/
│   │   ├── routers/        # Routers catalog, cart, orders, reviews, vendor y _app
│   │   ├── client.tsx      # TRPCReactProvider y hooks de cliente
│   │   ├── context.ts      # Contexto compartido (user, tenantSlug, payload)
│   │   ├── init.ts         # Procedures base, protected y vendor (SuperJSON)
│   │   ├── query-client.ts # Factory QueryClient SSR/CSR
│   │   └── server.tsx      # Proxy SSR y caller de servidor
│   ├── middleware.ts       # Inyección segura de x-tenant-slug por subdominio
│   ├── env.ts              # Validación de variables de entorno con Zod
│   ├── payload.config.ts   # Configuración de Payload CMS v3 + plugin multi-tenant
│   └── payload-types.ts    # Tipos autogenerados por Payload (sí se versiona)
├── scripts/
│   └── seed-dev.ts         # Seed idempotente local (2 tiendas, 9 categorías, 7 productos)
├── .env.example            # Plantilla de variables de entorno
├── .gitignore              # Ignora .env*, media/, node_modules/, .next/
├── AGENTS.md               # Reglas y contexto persistente del proyecto
├── components.json         # Configuración de Shadcn UI
├── next.config.ts          # Configuración de Next.js
├── package.json            # Scripts y dependencias
└── tsconfig.json           # Configuración de TypeScript
```

---

## Funcionalidades por fase

- [x] **F0 — Inicialización**: Next.js 15, TypeScript, Tailwind CSS v4, Shadcn UI (`Button`), `cn`, `env.ts` con Zod, `.gitignore`, `AGENTS.md`, `README.md` base.
- [x] **F1 — Payload CMS v3 + MongoDB**: colecciones base, plugin multi-tenant y `payload-types.ts`.
- [x] **F2 — Auth, RBAC y subdominios**: middleware de tenants, cookies seguras, login/registro y roles.
- [x] **F3 — tRPC v11 + React Query + nuqs**: routers tipados y filtros sincronizados en URL.
- [x] **F4 — Catálogo público neo-brutalista**: home por tenant, categorías, detalle de producto y filtros.
- [ ] **F5 — Carrito, checkout y Stripe Connect (10%)**: órdenes, biblioteca y webhook.
- [ ] **F6 — Post-venta**: `library` protegida, reseñas (1–5), calificaciones y contenido adicional.
- [ ] **F7 — Admin de vendedor**: control de acceso y bloqueo de publicación sin Stripe verificado.
- [ ] **F8 — Multi-tenancy avanzado y seguridad**: guards, `tenantProcedure`, headers y rate limit.
- [ ] **F9 — Despliegue en Vercel Hobby**: dominio comodín, MongoDB Atlas M0 y webhook de producción.
- [ ] **F10 — Hardening y observabilidad**: logger, error boundaries, analytics y runbook.

---

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `bun dev` | Levanta el servidor de desarrollo en `http://localhost:3000` (Turbopack) |
| `bun run build` | Compila el proyecto para producción |
| `bun start` | Inicia la build de producción |
| `bun run lint` | Ejecuta ESLint |
| `bun run typecheck` | Ejecuta la verificación de tipos con TypeScript (`tsc --noEmit`) |
| `bun run seed` | Carga datos de prueba locales (tiendas, categorías y productos) de forma idempotente |

---

## Roadmap / Fases

| Fase | Nombre | Rama | Estado |
| --- | --- | --- | --- |
| F0 | Inicialización + Git + README base | `fase-0-init` | ✅ |
| F1 | Payload CMS v3 + MongoDB local + multi-tenant | `fase-1-payload` | ✅ |
| F2 | Auth, RBAC y resolución de tenant por subdominio | `fase-2-auth` | ✅ |
| F3 | tRPC v11 + React Query + SuperJSON + nuqs | `fase-3-trpc` | ✅ |
| F4 | Catálogo público neo-brutalista | `fase-4-catalogo` | ✅ |
| F5 | Carrito, checkout y Stripe Connect (10%) | `fase-5-checkout` | ⬜ |
| F6 | Post-venta (library, reseñas, bonus content) | `fase-6-postventa` | ⬜ |
| F7 | Admin de vendedor y bloqueo por verificación | `fase-7-admin` | ⬜ |
| F8 | Multi-tenancy avanzado y seguridad | `fase-8-seguridad` | ⬜ |
| F9 | Despliegue en Vercel Hobby | `fase-9-deploy` | ⬜ |
| F10 | Hardening y observabilidad | `fase-10-hardening` | ⬜ |

---

## Troubleshooting (Windows / PowerShell)

- **`create-next-app` falla con nombre inválido**: npm no permite nombres de paquete que inicien con `_` ni mayúsculas.
- **MongoDB no conecta**: verifica que el servicio esté activo con `Get-Service -Name MongoDB` y que `DATABASE_URI` apunte a `127.0.0.1:27017` (no siempre conviene usar `localhost` si hay conflicto con IPv6).
- **Subdominios no cargan**: prueba primero en Chrome/Edge con `http://tienda-a.localhost:3000`; si falla, agrega la entrada al archivo `hosts` como se indica arriba.
- **Errores de políticas de ejecución en PowerShell**: verifica que Bun esté en tu `PATH` con `bun --version`.
- **`bunx payload generate:types` falla en Node.js v26 (`TypeError: Illegal constructor` en `undici`)**: ejecuta los generadores usando el runtime de **Bun**:
  ```powershell
  bun --env-file=.env.local -e "import { generateTypes } from 'payload/node'; import { generateImportMap } from './node_modules/payload/dist/bin/generateImportMap/index.js'; import configPromise from './src/payload.config.ts'; const config = await configPromise; await generateTypes(config); await generateImportMap(config);"
  ```
- **Error de Turbopack con Payload v3**: en Next.js 15 los scripts `dev` y `build` deben ejecutarse con Webpack (sin `--turbopack`).

---

## Licencia y créditos

Proyecto de uso personal y educativo (no comercial). Construido con tecnologías de código abierto.
