import { Page } from '@playwright/test';

let percySnapshot: any;
try {
  percySnapshot = require('@percy/playwright');
  if (percySnapshot && percySnapshot.default) percySnapshot = percySnapshot.default;
} catch (e) {
  percySnapshot = async () => { };
}

export async function takePercySnapshot(page: Page, name: string) {
  console.log('[INFO] Percy is waiting...')
  await page.waitForTimeout(10000);
  await percySnapshot(page, name);
}
