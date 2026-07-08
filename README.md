# 💾 Tienda EMU8086

Proyecto Final — React JS. Tienda online de procesadores (Intel/AMD) construida con React + Vite, Firebase (Authentication + Firestore) y React Router.

## Características

- Diseño responsivo con menú hamburguesa en mobile.
- Carrito de compras (`CarritoContext`): agregar, incrementar/decrementar, eliminar, sin duplicar productos.
- Autenticación con registro, login y roles (`AuthContext`). Los usuarios con rol `admin` acceden al Dashboard; los usuarios comunes no.
- CRUD completo de productos contra Firestore (mostrar, agregar, editar, eliminar), con subida de imágenes a ImgBB.
- Rutas públicas (Inicio, Productos, Contacto, Carrito, Detalle) y ruta protegida para administrador (`/dashboard`).
- Detalle de producto: título, precio, descripción, imagen, stock y categoría.
- Barra de búsqueda + paginación sobre la colección de productos.

## Requisitos previos

- Node.js 18+
- Una cuenta de [Firebase](https://console.firebase.google.com/) con **Authentication (Email/Password)** y **Firestore** habilitados.
- Una API Key de [ImgBB](https://api.imgbb.com/) (para la subida de imágenes desde el Dashboard).

## Configuración

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Crear un archivo `.env` en la raíz del proyecto con tus propias credenciales:
   ```
   VITE_FIREBASE_API_KEY=
   VITE_FIREBASE_AUTH_DOMAIN=
   VITE_FIREBASE_PROJECT_ID=
   VITE_FIREBASE_STORAGE_BUCKET=
   VITE_FIREBASE_MESSAGING_SENDER_ID=
   VITE_FIREBASE_APP_ID=
   VITE_IMGBB_API_KEY=
   ```
3. En Firestore, crear las colecciones `cliente` (usuarios: `nombre`, `email`, `rol`) y `productos` (`nombre`, `descripcion`, `categoria`, `precio`, `stock`, `imagen`).
4. Para tener un usuario administrador: registrate normalmente desde la app y luego, desde Firebase Console → Firestore → colección `cliente`, cambiá el campo `rol` de tu usuario a `"admin"`.

## Scripts

```bash
npm run dev       # entorno de desarrollo
npm run build     # build de producción (carpeta dist/)
npm run preview   # sirve el build localmente
npm run lint      # corre ESLint
```

## Estructura del proyecto

```
src/
├── components/
│   ├── items/       # listado y detalle de productos
│   ├── layouts/      # Header, Nav, Footer, Layout
│   ├── pages/        # páginas (Inicio, Carrito, Login, Registro, Dashboard, etc.)
│   ├── search/        # barra de búsqueda
│   ├── Paginacion.jsx
│   └── RutasProtegidas.jsx
├── context/           # CartContext, AuthContext, BusquedaContext
├── firebase/          # configuración de Firebase
└── hooks/             # usePaginacion
```

## Deploy

El proyecto está pensado para desplegarse en Netlify o Vercel. Recordá cargar las variables de entorno en el panel del hosting elegido, y autorizar el dominio final en Firebase Console → Authentication → Settings → Authorized domains.
