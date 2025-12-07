# Dockerfile for running Node.js scripts and queries

FROM node:20-alpine

# Set working directory
WORKDIR /app

# Install MongoDB client tools
RUN apk add --no-cache mongodb-tools

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application files
COPY . .

# Set environment variables
ENV MONGODB_URI=mongodb://admin:applemusic2024@mongodb:27017/apple_music_analytics?authSource=admin
ENV NODE_ENV=production

# Default command
CMD ["node", "--version"]
