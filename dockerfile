FROM node:24.5.0

WORKDIR /usr/src/aoo

COPY package.json ./

RUN npm install

COPY . .

EXPOSE 3000

CMD ["node", "module1.js"]