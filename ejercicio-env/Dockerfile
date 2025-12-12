FROM node:18-alpine

ARG VERSION_BUILD=1.0.0

ENV NODE_ENV=production
ENV APP_PORT=3000
ENV APP_VERSION=${VERSION_BUILD}

WORKDIR /app

COPY package.json ./
RUN npm install

COPY . .

EXPOSE ${APP_PORT}

CMD ["node", "server.js"]