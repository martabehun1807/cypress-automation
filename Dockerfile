FROM cypress/browsers:24.20.0

WORKDIR /e2e

COPY package*.json ./

RUN npm ci

COPY . .

RUN chown -R 1001:1001 /e2e

USER 1001

CMD ["npx", "cypress", "run", "--browser", "firefox"]