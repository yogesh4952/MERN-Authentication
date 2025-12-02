# Use official Node.js LTS image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build TypeScript
RUN npx tsc

# Expose the port your app runs on (adjust if different)
EXPOSE 4000

# Start the application
CMD ["node", "dist/server.js"]