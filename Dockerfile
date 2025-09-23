FROM node:22-alpine as build

# Define build arguments
ARG VITE_USER_API_URL
ARG VITE_CMS_API_URL  
ARG VITE_DEFAULT_TTL
ARG VITE_MAX_CACHE_SIZE
ARG VITE_CLEANUP_INTERVAL
ARG VITE_MODE_ENV

# Set environment variables for build
ENV VITE_USER_API_URL=$VITE_USER_API_URL
ENV VITE_CMS_API_URL=$VITE_CMS_API_URL
ENV VITE_DEFAULT_TTL=$VITE_DEFAULT_TTL
ENV VITE_MAX_CACHE_SIZE=$VITE_MAX_CACHE_SIZE
ENV VITE_CLEANUP_INTERVAL=$VITE_CLEANUP_INTERVAL
ENV VITE_MODE_ENV=$VITE_MODE_ENV

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

RUN npm run build-manual

FROM nginx:stable-alpine-slim
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]