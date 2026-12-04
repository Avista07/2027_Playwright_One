import { test } from "../../fixtures/forms-module_fixture";
import {faker} from "@faker-js/faker"


test.describe('Form Layouts Page Test Suit 1 @Fixture', () => {

    test('Verify Page manager', async({pom})=>{

        await pom.navigatetoFormsLayoutPage().navigateToFormsLayoutPageURL();
        await pom.navigatetoFormsLayoutPage().navigateToFormsLayoutPage();
        const name =faker.person.fullName();
        const email =faker.internet.email();

    
        await pom.navigatetoFormsLayoutPage().submitInlineForm(name, email);
        
 
     })

}
)