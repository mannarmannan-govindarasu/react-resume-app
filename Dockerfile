# Multi-stage build for production
FROM node:18-alpine AS builder

# Build frontend
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ .
RUN npm run build

# Production stage
FROM node:18-alpine

WORKDIR /app

# Copy backend files
COPY backend/package*.json ./
RUN npm ci --only=production

# Copy built frontend
COPY --from=builder /app/frontend/dist ./public

# Copy backend source
COPY backend/ ./

EXPOSE 5000

CMD ["node", "server.js"]

