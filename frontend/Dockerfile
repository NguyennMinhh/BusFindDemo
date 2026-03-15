FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

# Bắt buộc để hot reload hoạt động trên Windows/Docker
ENV CHOKIDAR_USEPOLLING=true

CMD ["npm", "start"]
