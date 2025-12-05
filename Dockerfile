# Usa la imagen oficial de Nginx
FROM nginx:alpine

# Copia tu app al directorio de Nginx
COPY . /usr/share/nginx/html

# Expone el puerto 80
EXPOSE 80