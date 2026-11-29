//bloquear todas as propagandas do ads que surgirem
import { test as base } from '@playwright/test';

export const test = base.extend({
  page: async ({ page }, use) => {
    await page.route(/googlesyndication|doubleclick|googleadservices|google_vignette/, route => route.abort());
    await use(page);
  },
});