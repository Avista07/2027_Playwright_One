import test from "@playwright/test";
import { LoginPage } from "../../../login-module/pages/login.page";
import { PageManager } from "../../pages/page-manager";
import {faker} from "@faker-js/faker"
import { FormLayoutsPage } from "../../pages/form-layouts.page";
import { TestInfo } from "@playwright/test";


test.describe('Form Layouts Page Test Suit 1', () => {

    test.beforeEach(async ({page})=>{
        await page.goto('/')
        const loginPage = new LoginPage(page)
        await loginPage.navigateToLoginPage();
        await loginPage.loginWithUsernamePassword('abc@gmail.com', 'Password@123')

    })


    test('Verify successfull inline form submission @Smoke', async({page})=>{

       const formLayoutsPage = new FormLayoutsPage(page);
       await formLayoutsPage.navigateToFormsLayoutPage();
       await formLayoutsPage.submitInlineForm("Name", "emalID@gmail.com");

    })


    test('Verify Page manager', async({page}, TestInfo)=>{

        const pom = new PageManager(page);
        if(TestInfo.project.name=="Mobile"){

        }
        await pom.navigatetoFormsLayoutPage().navigateToFormsLayoutPageURL();
        await pom.navigatetoFormsLayoutPage().navigateToFormsLayoutPage();
        const name =faker.person.fullName();
        const email =faker.internet.email();

    
        await pom.navigatetoFormsLayoutPage().submitInlineForm(name, email);
        
 
     })

}
)