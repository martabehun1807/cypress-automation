FROM cypress/included:13.6.0

WORKDIR /e2e

CMD ["--browser", "firefox", "--spec", "cypress/e2e/spec.cy.js", "--config", "video=false"]