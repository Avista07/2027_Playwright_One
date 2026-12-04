import { expect, Locator, Page } from "@playwright/test";

export class LoginPage {

    readonly page : Page;
    readonly auth: Locator;
    readonly login: Locator;

    readonly emailaddress : Locator;
    readonly password : Locator;
    readonly loginButton : Locator;

    constructor(page: Page) {
        this.page = page;
        this.auth = this.page.getByTitle('Auth')
        this.login = this.page.getByTitle('Login')
        this.emailaddress = this.page.getByLabel('Email address:');
        this.password=this.page.getByPlaceholder('Password');
        this.loginButton=this.page.getByRole('button', {name: ' Log In '});
    }


     async navigateToLoginPage() {
       await this.auth.click();
       await this.login.click();
       await expect(this.page).toHaveURL(/auth\/login/);

    }

    async loginWithUsernamePassword(username : string, password : string) {
        await this.emailaddress.fill('abc@gmail.com');
        await this.password.fill('Password@123')
        await this.loginButton.click();
        await expect(this.page).toHaveURL(/iot-dashboard/)
    }

   

}