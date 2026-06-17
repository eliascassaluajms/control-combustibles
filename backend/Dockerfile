# 1. Usar una imagen oficial y ligera de Node.js
FROM node:18-alpine

# 2. Definir el directorio de trabajo dentro del contenedor
WORKDIR /usr/src/app

# 3. Copiar los archivos de dependencias primero para aprovechar la caché de Docker
COPY package*.json ./

# 4. Instalar las dependencias del proyecto
RUN npm install

# 5. Copiar el resto del código fuente del backend
COPY . .

# 6. Informar el puerto en el que escucha la aplicación (coincide con el .env)
EXPOSE 5000

# 7. Comando para arrancar la aplicación en modo desarrollo
CMD ["npm", "run", "dev"]
