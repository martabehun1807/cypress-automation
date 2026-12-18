Cypress.Commands.add("createExpense", (expenseData) => {
  return cy.request({
    method: "POST",
    url: "/api/expenses",
    body: expenseData,
  });
});

Cypress.Commands.add("createCar", (carData) => {
  return cy.request({
    method: "POST",
    url: "/api/cars",
    body: carData,
  });
});

Cypress.Commands.add("deleteCar", (carId) => {
  return cy.request({
    method: "DELETE",
    url: `/api/cars/${carId}`,
  });
});
