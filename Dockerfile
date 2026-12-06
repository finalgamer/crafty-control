# Build: old CRA 3 / Ionic 4 app needs Node 16 (webpack 4 breaks on OpenSSL 3).
FROM node:16-bullseye AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
ENV PUBLIC_URL=/ GENERATE_SOURCEMAP=false CI=false
RUN npm run build

# Serve: static files, non-root nginx on 8080.
FROM nginxinc/nginx-unprivileged:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 8080
