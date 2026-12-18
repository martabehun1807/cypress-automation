FROM cypress/browsers:24.20.0

WORKDIR /e2e

ENV HOME=/home/node
ENV CYPRESS_CACHE_FOLDER=/home/node/.cache/Cypress
ENV CYPRESS_VERIFY_TIMEOUT=120000
ENV CI=true

RUN mkdir -p /home/node/.cache/Cypress \
    && chown -R 1001:1001 /home/node /e2e

COPY --chown=1001:1001 package*.json ./

USER 1001

RUN npm ci

COPY --chown=1001:1001 . .

CMD ["npx", "cypress", "run", "--browser", "firefox"]