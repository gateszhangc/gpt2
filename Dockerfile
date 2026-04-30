FROM nginx:1.27-alpine

WORKDIR /usr/share/nginx/html

COPY index.html ./index.html
COPY styles.css ./styles.css
COPY canvas-design.js ./canvas-design.js
COPY favicon.svg ./favicon.svg
COPY site.webmanifest ./site.webmanifest
COPY robots.txt ./robots.txt
COPY sitemap.xml ./sitemap.xml
COPY healthz ./healthz

