import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login.page';

test.beforeEach(async ({page})=>{
  await page.goto('/')
  const loginPage = new LoginPage(page)
  await loginPage.navigateToLoginPage();
  await loginPage.loginWithUsernamePassword('abc@gmail.com', 'Password@123')

})

test('has title', async ({ page }) => {
  await expect(page).toHaveTitle(/ui-playgroundssss/)

});


// test('Verify successful login', async({page})=>{


// })
