# Tienda Tech – Aplicación Full Stack

Tienda virtual de productos tecnológicos con **dos interfaces** que comparten **un solo backend** y **una sola base de datos**.

| Parte | Tecnología | Quién la usa |
|---|---|---|
| `backend/` | Node.js + Express + TypeScript + Mongoose | API REST central |
| `frontend-angular/` | Angular 16 + TypeScript | Administrador (panel) |
| `frontend-nextjs/` | Next.js + React + TypeScript | Clientes (tienda) |
| Base de datos | MongoDB Atlas | Compartida |

## Arquitectura

```
Angular (admin) ──┐
                  ├──> API REST (Express) ──> MongoDB
Next.js (cliente)─┘        JWT + roles
```

- **Colecciones:** `users` (rol admin/client), `products`, `orders` (referencia a `users` y a `products`).
- **Seguridad:** contraseñas con hash (bcryptjs), JWT con expiración, middleware `protect` (autenticación) y `authorize('admin')` (roles), validación con Zod, CORS por lista de orígenes, secretos en variables de entorno.
- **Registro público:** siempre crea clientes. El administrador solo se crea con el seed.

## Endpoints

| Método | Ruta | Acceso |
|---|---|---|
| POST | `/api/auth/register` | Público |
| POST | `/api/auth/login` | Público |
| GET | `/api/auth/me` | Logueado |
| GET | `/api/products` (`?q=&category=&minPrice=&maxPrice=&page=`) | Público |
| POST / PUT / DELETE | `/api/products` · `/api/products/:id` | Admin |
| POST | `/api/orders` | Logueado |
| GET | `/api/orders` | Admin: todos · Cliente: los suyos |
| GET | `/api/orders/:id` | Dueño o admin |
| PATCH | `/api/orders/:id/status` | Admin |
| GET | `/api/stats` | Admin |

## Instalación local

Requisitos: Node 18+ (recomendado 18 o 20 por Angular 16), cuenta en MongoDB Atlas.

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env      # edita MONGO_URI y JWT_SECRET
npm run seed              # crea admin + productos de ejemplo
npm run dev               # http://localhost:4000/api/health
```
Admin por defecto: `admin@tienda.com` / `Admin123!` (cámbialo en `.env`).

### 2. Angular 16 (panel admin)
```bash
npx @angular/cli@16 new frontend-angular --routing --style=css --standalone --skip-tests
```
Cuando pregunte si sobrescribir/ya existe la carpeta, crea el proyecto en otra ruta y **copia encima** el contenido de `src/` de esta carpeta (`main.ts`, `styles.css` y la carpeta `app/`), reemplazando archivos. Luego:
```bash
cd frontend-angular
ng serve                  # http://localhost:4200
```
Si el CLI generó `app.component.html/css`, bórralos (no se usan).

### 3. Next.js (tienda)
```bash
npx create-next-app@latest frontend-nextjs --typescript --app --no-tailwind --eslint --import-alias "@/*"
```
Copia encima `app/`, `components/`, `context/`, `services/` y `.env.local.example` (renómbralo a `.env.local`). Luego:
```bash
cd frontend-nextjs
npm run dev               # http://localhost:3000
```

## Despliegue

1. **MongoDB Atlas:** crea un cluster gratuito, un usuario de base de datos y en *Network Access* permite `0.0.0.0/0`.
2. **Backend en Render:** nuevo *Web Service* desde GitHub, carpeta raíz `backend`.
   - Build: `npm install && npm run build` · Start: `npm start`
   - Variables: `MONGO_URI`, `JWT_SECRET`, `CORS_ORIGINS` (URLs de Vercel separadas por coma, sin `/` final).
   - Ejecuta el seed una vez desde tu PC apuntando al `MONGO_URI` de Atlas.
3. **Angular en Vercel:** carpeta `frontend-angular`, framework Angular, output `dist/frontend-angular/browser`. Antes, pon la URL del backend en `src/app/config.ts`.
4. **Next.js en Vercel:** carpeta `frontend-nextjs`, variable `NEXT_PUBLIC_API_URL=https://TU-BACKEND.onrender.com/api`.
5. Vuelve a Render y actualiza `CORS_ORIGINS` con las dos URLs de Vercel.

> Render gratis "duerme" el servicio; la primera petición puede tardar ~50 s. Ábrelo antes de grabar el video.

## Enlaces entregables
- Repositorio: _pendiente_
- Panel Angular: _pendiente_
- Tienda Next.js: _pendiente_
- API: _pendiente_
