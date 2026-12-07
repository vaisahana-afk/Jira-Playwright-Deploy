import { test, expect } from '@playwright/test';

const loginUrl = 'https://www.saucedemo.com/';

test.beforeEach(async ({ page }) => {
  await page.goto(loginUrl);
});

test('TC-POS-01: login page loads with required controls', async ({ page }) => {
  await expect(page.getByPlaceholder('Username')).toBeVisible();
  await expect(page.getByPlaceholder('Password')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});

test('TC-POS-02: standard user can log in successfully', async ({ page }) => {
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page.getByRole('banner')).toContainText('Products');
});

test('TC-NEG-01: locked-out user is rejected', async ({ page }) => {
  await page.getByPlaceholder('Username').fill('locked_out_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(loginUrl);
  await expect(page.getByRole('alert')).toContainText('Epic sadface: Sorry, this user has been locked out.');
});

test('TC-NEG-02: incorrect password is rejected', async ({ page }) => {
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('wrong_pass');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(loginUrl);
  await expect(page.getByRole('alert')).toContainText('Epic sadface: Username and password do not match any user in this service');
});
