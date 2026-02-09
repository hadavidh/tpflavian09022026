# build Angular
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# Si ton projet Angular n'est pas "defaultProject", il faudra préciser --project <nom>
RUN npm run build -- --configuration production

# serve via nginx
FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Chemin "dist" à ajuster si nécessaire (voir note juste après)
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
