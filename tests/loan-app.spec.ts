import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker/locale/en";
import { LoanAppPage } from "./Pages/loan-app-page";

let loanPage: LoanAppPage;

test.beforeEach(async ({ page }) => {
  loanPage = new LoanAppPage(page);
  await loanPage.open();
});

test("verify app fields are in place", async ({ page }) => {
  await expect(loanPage.amountField).toBeVisible();
  await expect(loanPage.amountFieldSlider).toBeVisible();
  await expect(loanPage.periodField).toBeVisible();
  await expect(loanPage.periodFieldSlider).toBeVisible();
  await expect(loanPage.applyButton).toBeVisible();
});

test("verify apply for loan button scrolls back to top", async ({ page }) => {
  await loanPage.checkApplyforLoanButtons(loanPage.imageButton1);
  await expect(loanPage.amountField).toBeInViewport();
  await loanPage.checkApplyforLoanButtons(loanPage.imageButton2);
  await expect(loanPage.amountField).toBeInViewport();
});

test("apply for loan e2e", async ({ page }) => {
  await loanPage.applyNowForLoan();
  await expect(loanPage.continueButton).toBeDisabled();
  await loanPage.login(faker.internet.email(), faker.internet.password());
  await expect(loanPage.fullNameField).toBeVisible();
  await expect(loanPage.languageField).toBeVisible();
  await expect(page).toHaveURL(/.*loan-decision/);
  await loanPage.completeLoanDecision();
  await loanPage.confirmSuccessDecision();
  await expect(loanPage.amountField).toBeVisible();
});

test("verify validation error for amount field", async ({ page }) => {
  await loanPage.fillAmountField("0");
  await expect(loanPage.errorField).toBeVisible();
  await loanPage.fillAmountField("500");
  await expect(loanPage.errorField).toBeHidden();
});
