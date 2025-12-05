FROM oven/bun:1 AS base

WORKDIR /app

# Install dependencies only when needed
COPY package.json package-lock.json ./
RUN bun install --frozen-lockfile

# Copy source code
COPY . .

# Expose port
EXPOSE 3000

# Start the app
CMD ["bun", "dev"]
