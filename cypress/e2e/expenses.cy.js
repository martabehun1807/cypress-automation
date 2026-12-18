import LoginPage from "../pages/LoginPage";
import ExpensesPage from "../pages/ExpensesPage";
import GaragePage from "../pages/GaragePage";

describe("Fuel Expenses Tests", () => {
  const loginPage = new LoginPage();
  const expensesPage = new ExpensesPage();
  const garagePage = new GaragePage();

  let createdCarId;

  afterEach(() => {
    if (createdCarId !== undefined) {
      cy.deleteCar(createdCarId).then((response) => {
        createdCarId = undefined;
        expect(response.status).to.eq(200);
      });
    }
  });

  it("Should add fuel expenses", () => {
    cy.visit("/", {
      auth: {
        username: "guest",
        password: "welcome2qauto",
      },
    });

    loginPage.clickSignIn();

    cy.env(["userEmail", "passwordKey"]).then((env) => {
      loginPage.enterEmail(env.userEmail);

      cy.env([env.passwordKey]).then((passwords) => {
        loginPage.enterPassword(passwords[env.passwordKey]);
      });
    });

    loginPage.clickLogin();

    cy.intercept("POST", "**/api/cars").as("createCar");

    garagePage.clickAddCar();

    cy.get(".modal.show").should("be.visible");

    garagePage.selectCarBrand("BMW");
    garagePage.selectCarModel("X5");
    garagePage.enterMileage("10000");
    garagePage.saveCar();

    cy.wait("@createCar").then((interception) => {
      createdCarId = interception.response.body.data?.id;

      expect(interception.response.statusCode).to.eq(201);
      expect(createdCarId).to.be.a("number");
    });

    cy.intercept("GET", "**/api/expenses?carId=*").as("getExpenses");

    expensesPage.openExpenses();

    cy.wait("@getExpenses").then((interception) => {
      const requestUrl = new URL(interception.request.url);

      expect(Number(requestUrl.searchParams.get("carId"))).to.eq(createdCarId);
    });

    cy.intercept("POST", "**/api/expenses").as("createExpense");

    expensesPage.clickAddExpense();

    cy.get(".modal.show").should("be.visible");

    expensesPage.enterMileage("13000");
    expensesPage.enterLiters("40");
    expensesPage.enterTotalCost("2000");

    expensesPage.saveExpense();

    cy.wait("@createExpense").then((interception) => {
      expect(interception.request.body.carId).to.eq(createdCarId);
      expect(interception.response.statusCode).to.eq(200);
    });

    cy.get(".modal.show").should("not.exist");

    expensesPage.verifyExpenseExists("40", "2000");
  });
});
