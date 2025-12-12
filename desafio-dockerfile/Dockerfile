FROM node:18-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm install

FROM node:18-alpine AS runner
WORKDIR /app

LABEL maintainer="tu-nombre@ejemplo.com"
LABEL description="Imagen optimizada con Multi-stage y Seguridad"

COPY --from=builder /app/node_modules ./node_modules
COPY . .

RUN chown -R node:node /app

USER node

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD node healthcheck.js

ENV PORT=3000
EXPOSE 3000

CMD ["npm", "start"]