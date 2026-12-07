FROM node:20-alpine

WORKDIR /app

# Next.js ke rewrites build ke waqt bake hote hain, isliye Magento ka URL yahan chahiye
ARG MAGENTO_URL=http://nginx
ENV MAGENTO_URL=$MAGENTO_URL
ENV NEXT_TELEMETRY_DISABLED=1

COPY package.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000
CMD ["npm", "start"]
