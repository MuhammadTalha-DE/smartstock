# Server uses Bun, not Node
FROM oven/bun:1

WORKDIR /app

COPY package.json ./
# If you have bun.lock in server, it will copy it too
COPY bun.lock* ./

RUN bun install

COPY . .

EXPOSE 4000

CMD ["bun", "run", "start"]