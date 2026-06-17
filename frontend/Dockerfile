# 1. Usar la misma versión ligera de Node.js
FROM node:20-alpine

# 2. Definir el directorio de trabajo
WORKDIR /usr/src/app

# 3. Copiar archivos de dependencias para optimizar tiempos de construcción
COPY package*.json ./

# 4. Instalar las dependencias
RUN npm install

# 5. Copiar todo el código del frontend
COPY . .

# 6. Informar el puerto por defecto de desarrollo de React
EXPOSE 5173

# 7. Comando para iniciar el servidor de desarrollo de React
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]
