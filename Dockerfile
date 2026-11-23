# Build stage
FROM node:24-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Copy all source files
COPY . .

# Install all dependencies including dev dependencies for building
RUN npm ci

# Install tsc-alias for path mapping resolution
RUN npm install -g tsc-alias

# Build TypeScript to JavaScript
RUN npm run build

# Resolve path mappings in compiled code
RUN tsc-alias

# Production stage
FROM node:24-alpine

WORKDIR /app

# Install wget for health check
RUN apk add --no-cache wget

# Copy package files and install only production dependencies
COPY package*.json ./
RUN npm ci --omit=dev 
# && npm cache clean --force

# Create a non-root user for security
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

# Copy the entire dist folder after build

# Copy built files from builder stage
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/src/locales ./dist/locales
COPY --from=builder /app/src/constants/sample.pdf ./dist/constants/sample.pdf
COPY --from=builder /app/src/constants/sample1.pdf ./dist/constants/sample1.pdf
COPY --from=builder /app/src/constants/chatEN.md ./dist/constants/chatEN.md

# Change ownership to nodejs user
RUN chown -R nodejs:nodejs /app

USER nodejs


# Set environment variables
ENV NODE_ENV=production
ENV PORT=3000

# Expose port
EXPOSE 3000

# Start the application
CMD ["node", "dist/server.js"]

