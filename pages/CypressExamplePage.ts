import { Page } from '@playwright/test';

export class CypressExamplePage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigateToPage() {
        await this.page.goto('https://example.cypress.io');
    }

    async clickGetListItem() {
        await this.page.getByRole('listitem').filter({ hasText: /^get$/ }).click();
    }

    async clickGetLink() {
        await this.page.getByRole('link', { name: 'get', exact: true }).click();
    }

    async clickButton() {
        await this.page.getByRole('button', { name: 'Button' }).click();
    }
}