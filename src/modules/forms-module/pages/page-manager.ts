import { Page } from "@playwright/test";
import { FormLayoutsPage } from "./form-layouts.page"
import { DatePickerPage } from "./date-picker.page";

export class PageManager {


    readonly page: Page;
    
constructor(page : Page) {
    this.page = page;

}


navigatetoFormsLayoutPage() {
    return new FormLayoutsPage(this.page)

}

navigatetoDatePickerPage() {
    return new DatePickerPage(this.page)

}


}