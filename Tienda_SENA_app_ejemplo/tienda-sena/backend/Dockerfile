# 1. Imagen base liviana y con versión fija
FROM node:20-alpine
# 2. Carpeta de trabajo dentro de la imagen
WORKDIR /app
# 3. Primero las dependencias (aprovecha la caché)
COPY package*.json ./
RUN npm ci --omit=dev
# 4. Luego el código
COPY . .
# 5. Puerto que usa la app y usuario sin privilegios
EXPOSE 3000
USER node
# 6. Comando de arranque
CMD ["node", "server.js"]