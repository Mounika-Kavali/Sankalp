# Stage 1: Build the Angular application
FROM node:20.16.0-alpine AS build

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Update NPM to the latest compatible version (keeping npm 10)
RUN npm install -g npm@10.8.1

# Install dependencies
RUN npm install --legacy-peer-deps

# Copy the rest of the application code
COPY . .

# Install Angular CLI
RUN npm install -g @angular/cli@19.2.1

# Build the Angular application for production
RUN npm run build

# Stage 2: Serve the application with Nginx
FROM nginx:stable-alpine

# Copy the built Angular files from Stage 1
COPY --from=build /app/dist/ /var/www/html

# Configure Nginx to serve the Angular app
COPY --from=build /app/default.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
