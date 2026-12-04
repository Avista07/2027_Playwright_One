import { expect, Locator, Page } from "@playwright/test";

export class FormLayoutsPage {



    readonly page : Page;

    readonly forms : Locator;
    readonly formlayouts : Locator;


    readonly inlineFormName: Locator;
    readonly inlineFormEmail: Locator;
    readonly inlineFormSubmit: Locator;


    constructor(page : Page) {
        this.page = page;

        this.forms=this.page.getByTitle('Forms');
        this.formlayouts = this.page.getByTitle('Form Layouts');

        this.inlineFormName =  this.page.locator('nb-card' ,{has: this.page.locator(':text-is("Inline form")')}).getByPlaceholder('Jane Doe');
        this.inlineFormEmail =  this.page.locator('nb-card' ,{has: this.page.locator(':text-is("Inline form")')}).getByPlaceholder('Email');
        this.inlineFormSubmit = this.page.locator('nb-card' ,{has: this.page.locator(':text-is("Inline form")')}).getByRole('button', {name:'Submit'});

    }

    async navigateToFormsLayoutPage() {
       await this.forms.click();
       await this.formlayouts.click();
       await expect(this.page).toHaveURL(/\/pages\/forms\/layouts/)
    }

    async navigateToFormsLayoutPageURL() {
        await this.page.goto('/forms/layouts')
     }


    async submitInlineForm(name: string, email : string) {
      
        await this.inlineFormName.fill(name);
        await this.inlineFormEmail.fill(email);
        await this.inlineFormSubmit.click();
        // await expect(this.inlineFormSubmit).toHaveScreenshot();

    }
}