FROM node:20-alpine

WORKDIR /app

COPY db.json /app/db.json

# IMPORTANT: json-server-auth fonctionne avec express 4, pas express 5
RUN npm i -g express@4 json-server json-server-auth

EXPOSE 3000

CMD ["sh", "-lc", "json-server-auth /app/db.json --host 0.0.0.0 --port 3000"]
