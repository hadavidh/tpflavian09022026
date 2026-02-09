FROM node:20-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci
COPY . .

# Build Angular (projet "app")
RUN npm run build -- --configuration production --project app

# Si le build est dans dist/app/browser, on le remonte à la racine
RUN if [ -d dist/app/browser ]; then \
      rm -rf dist/app-root && mkdir -p dist/app-root && cp -a dist/app/browser/. dist/app-root/ ; \
    else \
      rm -rf dist/app-root && mkdir -p dist/app-root && cp -a dist/app/. dist/app-root/ ; \
    fi

RUN test -f dist/app-root/index.html

FROM nginx:1.27-alpine
RUN rm -rf /usr/share/nginx/html/*
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/app-root/ /usr/share/nginx/html/
EXPOSE 80
