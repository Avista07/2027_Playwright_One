import {test as base} from "@playwright/test";
import { PageManager } from "../pages/page-manager";

type FixtureTypes = {
    pom: PageManager
}

export const test= base.extend<FixtureTypes>({

    pom: async({page}, use)=> {

        await page.goto('/');
        const manager = new PageManager(page);
        //Before Test
        await use(manager)
        //After Test
        // Hand over happens back to fixture. Even if clean up failed, it wont impact Test failure

        // NOTE: Fixture only to be used for setup and teardown of Tests

    }
})