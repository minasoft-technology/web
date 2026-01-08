# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Install pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source files
COPY . .

# Build the Nuxt application (outputs to .output/)
RUN pnpm run build

# Production stage - Node.js server for SSR
FROM node:20-alpine AS runner

WORKDIR /app

# Set to production environment
ENV NODE_ENV=production
ENV NITRO_PORT=3000
ENV NITRO_HOST=0.0.0.0

# Copy the built output from builder stage
COPY --from=builder /app/.output ./.output

# Expose port
EXPOSE 3000

# Start the Nuxt server
CMD ["node", ".output/server/index.mjs"]
