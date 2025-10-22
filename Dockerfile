FROM node:22-alpine as build

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

RUN npm run build-manual

FROM nginx:stable-alpine-slim

# Install gettext for envsubst
RUN apk add --no-cache gettext

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf.template

# Set default value for VITE_KRATOS_API_URL_IP
ENV VITE_KRATOS_API_URL_IP=http://vlo-ory-kratos-svc-admin.vlo-ory:4434

EXPOSE 80

# Use envsubst to replace environment variables and start nginx
CMD ["/bin/sh", "-c", "envsubst '${VITE_KRATOS_API_URL_IP}' < /etc/nginx/nginx.conf.template > /etc/nginx/nginx.conf && nginx -g 'daemon off;'"]