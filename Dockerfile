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

# Set default value for PROXY_PASS_URL
ENV PROXY_PASS_URL=http://192.168.24.103:4434

EXPOSE 80

# Use envsubst to replace environment variables and start nginx
CMD ["/bin/sh", "-c", "envsubst '${PROXY_PASS_URL}' < /etc/nginx/nginx.conf.template > /etc/nginx/nginx.conf && nginx -g 'daemon off;'"]