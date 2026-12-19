FROM nginx:alpine

COPY index.html style.css script.js site-updates.js site-updates.css dali-street-2012.jpg dali-street-2024.jpg fiber.jpg culture.jpg street-recent.jpg river.jpg bakery.png /usr/share/nginx/html/
RUN sed -i 's/listen       80;/listen       10000;/' /etc/nginx/conf.d/default.conf

EXPOSE 10000
