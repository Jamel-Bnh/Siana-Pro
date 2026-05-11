# -------------------------------
# 1) Base image with Bun
# -------------------------------
FROM oven/bun:latest AS base

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# -------------------------------
# 2) Builder stage
# -------------------------------
FROM base AS builder

WORKDIR /app
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1

# 🔥 ADD THESE (IMPORTANT)
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_SITE_URL
ARG NEXT_PUBLIC_TURNSTILE_SITE_KEY
ARG TURNSTILE_SECRET_KEY

ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_TURNSTILE_SITE_KEY=$NEXT_PUBLIC_TURNSTILE_SITE_KEY
ENV TURNSTILE_SECRET_KEY=$TURNSTILE_SECRET_KEY

RUN bun run build

# -------------------------------
# 3) Runner
# -------------------------------
FROM oven/bun:latest AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000

COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

EXPOSE 3000

CMD ["bun", "run", "server.js"]