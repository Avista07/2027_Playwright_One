import { test } from "../../fixtures/forms-module_fixture";
import {faker} from "@faker-js/faker"
import * as allure from "allure-js-commons";


test.describe('Form Layouts Page Test Suit 1 @Fixture', () => {

    test('Verify Page manager', async({pom})=>{
        await allure.epic("Forms Epic");
        await allure.story("Forms Story");
        await allure.feature("Forms Feature");

        await pom.navigatetoFormsLayoutPage().navigateToFormsLayoutPageURL();
        await pom.navigatetoFormsLayoutPage().navigateToFormsLayoutPage();
        const name =faker.person.fullName();
        const email =faker.internet.email();

    
        await pom.navigatetoFormsLayoutPage().submitInlineForm(name, email);
        
 
     })

}
)