FROM node:22-alpine as build

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

ARG VITE_KRATOS_API_URL_IP
ENV VITE_KRATOS_API_URL_IP=$VITE_KRATOS_API_URL_IP

RUN npm run build-manual

FROM nginx:stable-alpine-slim
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]