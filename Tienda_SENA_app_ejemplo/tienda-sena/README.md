# Tienda SENA — aplicación de ejemplo

Aplicación de ejemplo del curso **Despliegue de Aplicaciones y Servicios en Contenedores Docker** (SENA · CIES · Ficha 3663942).

| Carpeta | Qué es | Tecnología | Puerto |
|---|---|---|---|
| `backend/` | API REST de productos | Node.js 20 + Express | 3000 |
| `frontend/` | Página web que consume la API | React + Vite (se publica con Nginx) | 80 dentro del contenedor |

## Rutas de la API

- `GET /api/health` → estado del servicio y nombre del contenedor que responde
- `GET /api/productos` → lista de productos
- `POST /api/productos` → agrega un producto (`{ "nombre": "...", "precio": 1000 }`)

## Tu tarea (Semana 2)

1. Escribir el `Dockerfile` y el `.dockerignore` de `backend/`.
2. Escribir el `Dockerfile` multi-etapa y el `.dockerignore` de `frontend/`.
3. Construir las imágenes, ejecutarlas y publicarlas en Docker Hub.

Sigue las guías de las Prácticas 2 y 3. **No necesitas instalar Node.js en tu equipo**: todo se construye dentro de Docker.

## Variables de entorno

- Backend: `PORT` (por defecto 3000) y `TIENDA_NOMBRE` (nombre que se muestra en la página).
- Frontend: `VITE_API_URL` (por defecto `http://localhost:3000`). Se aplica al construir la imagen.
