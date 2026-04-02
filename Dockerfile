# -------------------------------
# 1) Base image with Bun
# -------------------------------
FROM oven/bun:latest AS base

# Set working dir
WORKDIR /app

# Copy lock & package files
COPY package.json bun.lock ./

# Install dependencies with Bun
RUN bun install --frozen-lockfile

# -------------------------------
# 2) Builder stage
# -------------------------------
FROM base AS builder

WORKDIR /app

# Copy everything (source code)
COPY . .

# Disable Next.js telemetry
ENV NEXT_TELEMETRY_DISABLED=1

# Build the Next.js app
RUN bun run build

# -------------------------------
# 3) Runner (production) stage
# -------------------------------
FROM oven/bun:latest AS runner

WORKDIR /app

# Set environment
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000

# Copy built app from builder
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

# Expose the app port
EXPOSE 3000

# Run the server (Next standalone entrypoint)
CMD ["bun", "run", "server.js"]