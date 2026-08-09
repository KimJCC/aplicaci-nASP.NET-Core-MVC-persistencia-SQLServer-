# Etapa 1: Preparación/Build (Node Alpine para validar/minificar estáticos)
FROM node:20-alpine AS build-stage
WORKDIR /app
COPY package*.json ./
RUN if [ -f package.json ]; then npm install; fi
COPY . .

# Etapa 2: Runtime final con Nginx Alpine
FROM nginx:alpine
# Copiar configuración personalizada de Reverse Proxy
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Copiar artefactos estáticos generados
COPY --from=build-stage /app/index.html /usr/share/nginx/html/index.html
COPY --from=build-stage /app/app.js /usr/share/nginx/html/app.js

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]