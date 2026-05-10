FROM node:lts-alpine

WORKDIR /app

COPY package*.json ./
RUN npm i

COPY . .

EXPOSE 8800

CMD ["npm", "run", "dev"]
