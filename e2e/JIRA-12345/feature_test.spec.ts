import { test, expect } from '../../utils/apiFixture';
import { runSql, closeSql } from '../../utils/sqlClient';
import { validateSchema } from '../../utils/jsonSchema';
import { modifyPayload } from '../../utils/jsonModifier';
import { CypressExamplePage } from '../../pages/CypressExamplePage';
import commonData from '../../utils/common.json';

import addUser from '../../test-data/payloadAddUserAPI.json';
import schemaAddUser from '../../fixtures/payloadAddUserAPI.schema.json';

const firstName = 'Madhawa';
const lastName = 'Ratnayake';
const age = '99';
const randomNumber = '';

test.afterAll(async () => {
    await closeSql();
});

test('Test', async ({ page, api }) => {
    const cypressPage = new CypressExamplePage(page);

    const payloadAddUser = modifyPayload(addUser, {
        firstName: firstName,
        lastName: lastName,
        age: age,
    });
    const responseAddUser = await api.post(commonData.DummyJSON.addUser.apiEndpoint, payloadAddUser, {});
    const responseBodyAddUser = await responseAddUser.json();
    expect(responseAddUser.status()).toBe(200);
    validateSchema(schemaAddUser, responseBodyAddUser);
    expect(responseBodyAddUser.firstName).toBe(firstName);
    expect(responseBodyAddUser.lastName).toBe(lastName);
    expect(responseBodyAddUser.age).toBe(age);
    const userId = responseBodyAddUser.id;

    const dbUser = await runSql(`SELECT * FROM Users WHERE ID='${userId}'`);
    expect(dbUser).toBeDefined();
    expect(dbUser.length).toBeGreaterThanOrEqual(1);
    expect(dbUser[0].FIRST_NAME).toBe(firstName);
    expect(dbUser[0].LAST_NAME).toBe(lastName);
    expect(dbUser[0].AGE).toBe(age);

    await cypressPage.navigateToPage();
    await cypressPage.clickGetListItem();
    await cypressPage.clickGetLink();
    await cypressPage.clickButton();
});

