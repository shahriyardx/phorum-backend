# syntax=docker/dockerfile:1.7
FROM oven/bun:latest AS base
WORKDIR /app

FROM base AS deps
COPY bun.lock* package.json ./
RUN bun install --ci

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production PORT=5000

# bring node_modules from deps layer
COPY --from=deps /app/node_modules ./node_modules
COPY . .

EXPOSE 5000

CMD ["bun", "run", "start"]
