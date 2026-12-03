# Tienda SENA V2 — Despliegue con Docker y Docker Compose

Portafolio completo del curso complementario **Despliegue de Aplicaciones y Servicios en Contenedores Docker** (Ficha `3663942`, SENA Regional Huila · CIES · Instructora Karol Correa).

## Contenido del repositorio
- `tienda-sena/`: Proyecto Final (**Ruta B: Tienda SENA personalizada**) con `compose.yaml`, `frontend/` (React + Vite + Nginx), `backend/` (Node.js + Express + MySQL), `db` (`mysql:8.4` con volumen `datos` y `healthcheck`), `adminer`, `.env.example`, `.gitignore` y `README.md`.
- `servidor-tienda/`: Configuración de despliegue tipo producción (`compose.prod.yaml`) usando imágenes publicadas en Docker Hub.
- `Semana1_*` a `Semana4_*`: Guías PDF, capturas de verificación, trabajos autónomos y video demostrativo (`Video_ProyectoFinal_Ladino_Jaime.mp4`).
- `Informe_Practicas_Docker_Ladino_Jaime.pdf`: Informe consolidado de las Semanas 1 a 4.

## Imágenes en Docker Hub
- Backend: https://hub.docker.com/r/chaime1/api-tienda
- Frontend: https://hub.docker.com/r/chaime1/web-tienda

## Autor
**Jaime Andrés Ladino Montealegre** · Ficha de origen `3407799` · Ficha del curso `3663942`
