FROM nginx:alpine

WORKDIR /app

COPY dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

RUN apk add --no-cache certbot certbot-nginx

EXPOSE 80 443

CMD ["nginx", "-g", "daemon off;"]