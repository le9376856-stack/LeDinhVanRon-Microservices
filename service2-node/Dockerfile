
FROM node:26-bookworm-slim

WORKDIR /app

COPY server.js .

RUN mkdir -p /app/data

EXPOSE 3000

CMD ["node", "server.js"]
