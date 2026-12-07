# Use the official Nginx image.
FROM nginx

# Remove the default page and copy the lab website.
RUN rm -rf /usr/share/nginx/html/*
COPY index.html /usr/share/nginx/html/index.html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
