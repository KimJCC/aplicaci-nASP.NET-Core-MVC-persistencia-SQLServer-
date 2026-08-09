FROM node:20-alpine

WORKDIR /app

# Aprovechar el caché de capas copiando primero dependencias
COPY package*.json ./
RUN npm install --omit=dev

# Copiar el resto del código fuente
COPY . .

EXPOSE 3000

CMD ["node", "index.js"]