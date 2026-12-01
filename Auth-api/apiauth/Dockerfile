# Microservicio de autenticacion (Node/Express)
FROM node:16
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY . .
EXPOSE 3000
CMD ["node", "app.js"]
