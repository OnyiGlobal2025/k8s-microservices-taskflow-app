# Step 1: Build the app using the Node.js environment (use node:alpine for smaller image)
FROM node:20.19-alpine AS build

WORKDIR /app

# Copy package.json and install dependencies
COPY package.json .
COPY package-lock.json .
RUN npm install

# Copy the rest of the app files
COPY . .

# Build the app for production
RUN npm run build

# Step 2: Serve the app using a lightweight server (serve)
FROM nginx:alpine

# Copy the built app from the build stage to Nginx's public folder
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80 to be accessed from the outside
EXPOSE 80

# Run Nginx to serve the app
CMD ["nginx", "-g", "daemon off;"]