import {Page,Locator} from '@playwright/test';
export class BasePage{
    protected readonly page: Page;
    constructor(page:Page){
        this.page = page;
    }
    // navigate url
    async navigate(url:string){
        await this.page.goto(url);
    }

    // click element
    async clickElement(locator:Locator){
        await locator.waitFor({state:'visible'});
        await locator.click();
    }
    // enter text
    async enterText(locator:Locator,value:string){
        await locator.fill(value);
    }
    // get text
    async getElementText(locator:Locator,){
        return await(locator.innerText);
    }
    // is visible
    async isElementVisible(locator:Locator){
        return await(locator.isVisible);
    }
}